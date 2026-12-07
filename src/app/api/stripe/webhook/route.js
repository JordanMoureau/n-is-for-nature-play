import { NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs";

export async function POST(request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secretKey || !webhookSecret) {
    console.error("Missing Stripe environment variables.");

    return NextResponse.json(
      { error: "Stripe configuration is incomplete." },
      { status: 500 }
    );
  }

  const stripe = new Stripe(secretKey);

  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing Stripe signature." },
      { status: 400 }
    );
  }

  let event;

  // Verify that the event came from Stripe.
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    console.error("Webhook signature verification failed:", error.message);

    return NextResponse.json(
      { error: "Invalid webhook signature." },
      { status: 400 }
    );
  }

  // Handle verified Stripe events.
  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        const session = event.data.object;

        if (session.mode !== "payment" || session.payment_status !== "paid") {
          break;
        }

        const lineItems = await stripe.checkout.sessions.listLineItems(
          session.id,
          { limit: 100 }
        );

        const ebookPrices = [
          process.env.STRIPE_PRICE_SENSORY_SPACE,
          process.env.STRIPE_PRICE_SEVEN_SENSES,
        ].filter(Boolean);

        const purchasedEbooks = lineItems.data.filter((item) =>
          ebookPrices.includes(item.price?.id)
        );

        if (!purchasedEbooks.length) {
          break;
        }

        console.log("Verified ebook purchase:", session.id);

        // TODO: Prevent duplicate order fulfillment.
        // TODO: Generate secure download access.
        // TODO: Send customer their download email.

        // Do not acknowledge fulfillment until implemented.
        return NextResponse.json(
          { error: "Order fulfillment is not configured yet." },
          { status: 503 }
        );
      }

      case "checkout.session.async_payment_failed": {
        const session = event.data.object;

        console.warn("Payment failed:", session.id);

        break;
      }

      default:
        console.log("Unhandled Stripe event:", event.type);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error("Webhook processing failed:", error.message);

    return NextResponse.json(
      { error: "Webhook processing failed." },
      { status: 500 }
    );
  }
}
