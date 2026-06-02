import { Resend } from "resend";

export type OrderEmailPayload = {
  productName: string;
  productSlug: string;
  variant: string;
  fulfillment: "made_to_order" | "dropship";
  amountPaid: string;
  customerEmail: string;
  customerPhone: string;
  shipName: string;
  shipLine1: string;
  shipLine2: string;
  shipCity: string;
  shipState: string;
  shipPostal: string;
  shipCountry: string;
  stripeSessionId: string;
};

function resolveFromAddress() {
  const configured = process.env.RESEND_FROM_EMAIL?.trim();
  if (configured?.includes("@")) {
    return configured.includes("<")
      ? configured
      : `DNA Jewelry <${configured}>`;
  }
  return "DNA Jewelry <onboarding@resend.dev>";
}

export async function sendOrderNotification(payload: OrderEmailPayload) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim();
  if (!apiKey || !toEmail) {
    return { ok: false as const, error: "Email not configured." };
  }

  const isDropship = payload.fulfillment === "dropship";
  const subject = isDropship
    ? `Paid order — blind ship: ${payload.productName}`
    : `Paid order — custom build: ${payload.productName}`;

  const lines = [
    isDropship
      ? "Place this on your WHOLESALE site using the ship-to address below (blind ship)."
      : "Custom G-Shock — build in-house; ship to address below when ready.",
    "",
    `Product: ${payload.productName}`,
    `Slug: ${payload.productSlug}`,
    payload.variant ? `Option: ${payload.variant}` : null,
    `Amount paid: ${payload.amountPaid}`,
    `Customer email: ${payload.customerEmail}`,
    payload.customerPhone ? `Customer phone: ${payload.customerPhone}` : null,
    "",
    "——— SHIP TO ———",
    payload.shipName,
    payload.shipLine1,
    payload.shipLine2 || null,
    `${payload.shipCity}, ${payload.shipState} ${payload.shipPostal}`,
    payload.shipCountry,
    "",
    `Stripe session: ${payload.stripeSessionId}`,
  ].filter((line): line is string => line !== null);

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: resolveFromAddress(),
    to: [toEmail],
    replyTo: payload.customerEmail || undefined,
    subject,
    text: lines.join("\n"),
  });

  if (error) {
    console.error("Order email error:", error.message);
    return { ok: false as const, error: error.message };
  }

  return { ok: true as const };
}
