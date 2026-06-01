import { NextResponse } from "next/server";
import { Resend } from "resend";

type InquiryBody = {
  name?: string;
  email?: string;
  interest?: string;
  budget?: string;
  message?: string;
  product?: string;
  length?: string;
  price?: string;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function resolveFromAddress() {
  const configured = process.env.RESEND_FROM_EMAIL?.trim();
  if (configured?.includes("@")) {
    return configured.includes("<")
      ? configured
      : `DNA Jewelry <${configured}>`;
  }
  return "DNA Jewelry <onboarding@resend.dev>";
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim();
  const fromEmail = resolveFromAddress();

  if (!apiKey || !toEmail) {
    const isProduction = process.env.NODE_ENV === "production";
    return NextResponse.json(
      {
        error: isProduction
          ? "Email is not configured on the server. In Netlify, go to Site configuration → Environment variables and add RESEND_API_KEY and INQUIRY_TO_EMAIL, then redeploy."
          : "Email is not configured yet. Add RESEND_API_KEY and INQUIRY_TO_EMAIL to .env.local and restart npm run dev.",
      },
      { status: 503 },
    );
  }

  let body: InquiryBody;
  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const interest = body.interest?.trim() ?? "";
  const budget = body.budget?.trim() ?? "";
  const product = body.product?.trim() ?? "";
  const length = body.length?.trim() ?? "";
  const price = body.price?.trim() ?? "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  const subject = product
    ? `Purchase inquiry: ${product} — DNA Jewelry`
    : "New inquiry — DNA Jewelry";

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    interest ? `Interest: ${interest}` : null,
    budget ? `Budget: ${budget}` : null,
    product ? `Piece: ${product}` : null,
    length ? `Length / size: ${length}` : null,
    price ? `Listed price: ${price}` : null,
    "",
    "Message:",
    message,
  ].filter((line): line is string => line !== null);

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: email,
    subject,
    text: lines.join("\n"),
  });

  if (error) {
    console.error("Resend error:", error.message, error.name, error.statusCode);

    const hint =
      error.name === "validation_error" &&
      error.message.toLowerCase().includes("testing emails")
        ? "While using Resend’s test sender, inquiries can only be delivered to the email address on your Resend account. Set INQUIRY_TO_EMAIL to that address, or verify a domain in Resend."
        : error.message ||
          "Could not send email. Please try again or contact us directly.";

    return NextResponse.json({ error: hint }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
