import { NextResponse } from "next/server";
import { getStripe } from "../../../lib/stripe";
import { getProduct } from "../../../lib/products";

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid checkout request." },
      { status: 400 }
    );
  }

  const product = getProduct(body?.productId);

  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 400 });
  }

  console.log("Stripe configuration check:", {
    hasSecretKey: !!process.env.STRIPE_SECRET_KEY,
    hasSevenSenses: !!process.env.STRIPE_PRICE_SEVEN_SENSES,
    hasSensorySpace: !!process.env.STRIPE_PRICE_SENSORY_SPACE,
    hasProductPrice: !!product.stripePriceId,
  });

  if (!product.stripePriceId) {
    console.error("Missing Stripe price for product:", body.productId);

    return NextResponse.json(
      { error: "Checkout is unavailable for this product." },
      { status: 500 }
    );
  }

  try {
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://nisfornatureplay.com";

    const origin = new URL(siteUrl).origin;

    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: product.stripePriceId, quantity: 1 }],
      metadata: { productId: body.productId },
      success_url: `${origin}/purchase-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/e-books-and-courses/${body.productId}`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe Checkout failed:", error.message);

    console.error("Stripe error details:", {
      type: error.type,
      code: error.code,
      statusCode: error.statusCode,
      detailCode: error.detail?.code,
      causeCode: error.detail?.cause?.code,
      detailName: error.detail?.name,
      requestId: error.requestId,
    });

    return NextResponse.json(
      { error: "Unable to start checkout. Please try again." },
      { status: 502 }
    );
  }
}
