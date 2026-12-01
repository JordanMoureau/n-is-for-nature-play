import { NextResponse } from "next/server";

export async function POST() {
  // TODO: Read the raw request body.
  // TODO: Verify Stripe's signature using STRIPE_WEBHOOK_SECRET.
  // TODO: Handle successful payments and fulfill each order once.
  // TODO: Send the customer their download email.
  // Only acknowledge events after they are handled successfully.

  return NextResponse.json(
    { error: "Webhook is not configured yet." },
    { status: 501 }
  );
}
