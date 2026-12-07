import { NextResponse } from "next/server";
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

  // TODO: Create a Stripe Checkout Session using product.stripePriceId.
  // TODO: Set success_url to:
  // /purchase-success?session_id={CHECKOUT_SESSION_ID}
  // TODO: Return { url: session.url }.

  return NextResponse.json(
    { error: "Checkout is not available yet. Please try again soon." },
    { status: 501 }
  );
}
