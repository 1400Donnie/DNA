import { NextResponse } from "next/server";
import {
  formatPrice,
  getFulfillmentType,
  getLengthPrice,
  getProductBySlug,
} from "@/lib/catalog";
import { getStripe, isStripeConfigured } from "@/lib/stripe";

type CheckoutBody = {
  slug?: string;
  variant?: string;
};

function siteOrigin(request: Request) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    let url = configured.replace(/\/$/, "");
    url = url.replace(/^https:\/\/https:\/\//i, "https://");
    url = url.replace(/^http:\/\/https:\/\//i, "https://");
    return url;
  }
  const host = request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") ?? "http";
  if (host) return `${proto}://${host}`;
  return "http://localhost:3000";
}

export async function POST(request: Request) {
  if (!isStripeConfigured()) {
    const isProduction = process.env.NODE_ENV === "production";
    return NextResponse.json(
      {
        error: isProduction
          ? "Checkout is not configured. Add STRIPE_SECRET_KEY in your host’s environment variables and redeploy."
          : "Checkout is not configured. Add STRIPE_SECRET_KEY to .env.local and restart npm run dev.",
      },
      { status: 503 },
    );
  }

  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const slug = body.slug?.trim();
  const variant = body.variant?.trim() ?? "";

  if (!slug) {
    return NextResponse.json({ error: "Product is required." }, { status: 400 });
  }

  const product = getProductBySlug(slug);
  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  if (product.lengthOptions?.length) {
    if (!variant || !product.lengthOptions.includes(variant)) {
      return NextResponse.json(
        { error: `Please select a valid ${product.optionsLabel ?? "option"}.` },
        { status: 400 },
      );
    }
  }

  const unitPrice = variant
    ? getLengthPrice(product, variant)
    : product.price;

  const origin = siteOrigin(request);
  const fulfillment = getFulfillmentType(product.category);
  const imagePath = product.images[0]?.src;
  const imageUrl = imagePath?.startsWith("http")
    ? imagePath
    : imagePath
      ? `${origin}${imagePath}`
      : undefined;

  const descriptionParts = [product.tagline];
  if (variant) descriptionParts.push(`${product.optionsLabel ?? "Option"}: ${variant}`);
  if (fulfillment === "dropship") {
    descriptionParts.push("Made to order · ships to you in 1–3 weeks");
  } else {
    descriptionParts.push("Handmade to order · allow 7–14 days");
  }

  const stripe = getStripe()!;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(unitPrice * 100),
            product_data: {
              name: product.name,
              description: descriptionParts.join(" · "),
              images: imageUrl ? [imageUrl] : undefined,
            },
          },
        },
      ],
      shipping_address_collection: {
        allowed_countries: ["US", "CA"],
      },
      phone_number_collection: { enabled: true },
      metadata: {
        productSlug: product.slug,
        productName: product.name,
        variant,
        fulfillment,
        listedPrice: formatPrice(unitPrice),
      },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/product/${product.slug}`,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Could not start checkout. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    const stripeMessage =
      err && typeof err === "object" && "message" in err
        ? String((err as { message: string }).message)
        : "";
    const hint =
      process.env.NODE_ENV !== "production" && stripeMessage
        ? stripeMessage
        : "Could not start checkout. Please try again.";
    return NextResponse.json({ error: hint }, { status: 502 });
  }
}
