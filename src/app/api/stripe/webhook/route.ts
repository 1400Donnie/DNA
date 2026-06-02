import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { formatPrice } from "@/lib/catalog";
import { sendOrderNotification } from "@/lib/order-email";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();

  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      { error: "Stripe webhook is not configured." },
      { status: 503 },
    );
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  const body = await request.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error("Webhook signature error:", err);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status !== "paid") {
      return NextResponse.json({ received: true });
    }

    const fullSession = await stripe.checkout.sessions.retrieve(session.id);
    const meta = fullSession.metadata ?? {};
    const shipping = fullSession.collected_information?.shipping_details;
    const address = shipping?.address;
    const amount =
      fullSession.amount_total != null
        ? formatPrice(fullSession.amount_total / 100)
        : meta.listedPrice ?? "—";

    await sendOrderNotification({
      productName: meta.productName ?? "Unknown product",
      productSlug: meta.productSlug ?? "",
      variant: meta.variant ?? "",
      fulfillment:
        meta.fulfillment === "made_to_order" ? "made_to_order" : "dropship",
      amountPaid: amount,
      customerEmail: fullSession.customer_details?.email ?? "",
      customerPhone: fullSession.customer_details?.phone ?? "",
      shipName: shipping?.name ?? "",
      shipLine1: address?.line1 ?? "",
      shipLine2: address?.line2 ?? "",
      shipCity: address?.city ?? "",
      shipState: address?.state ?? "",
      shipPostal: address?.postal_code ?? "",
      shipCountry: address?.country ?? "",
      stripeSessionId: fullSession.id,
    });
  }

  return NextResponse.json({ received: true });
}
