import { NextResponse } from "next/server";

export async function GET() {
  // TODO: Retrieve and verify the Stripe Checkout Session.
  // TODO: Confirm payment and the purchased product.
  // TODO: Serve its private PDF as an attachment.
  // Never accept an arbitrary file path from the request.

  return NextResponse.json(
    { error: "Downloads are not available yet." },
    { status: 501 }
  );
}
