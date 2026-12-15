import "server-only";
import Stripe from "stripe";
import { products } from "./products";

export async function verifyPurchase(id) {
  if (
    typeof id !== "string" ||
    !/^cs_(test|live)_[a-zA-Z0-9_]{8,240}$/.test(id)
  ) {
    return { state: "invalid" };
  }

  const key = process.env.STRIPE_SECRET_KEY?.trim();

  const sensoryPrice = process.env.STRIPE_PRICE_SENSORY_SPACE?.trim();

  const naturePrice = process.env.STRIPE_PRICE_SEVEN_SENSES?.trim();

  if (!key || !sensoryPrice || !naturePrice || sensoryPrice === naturePrice) {
    console.error("Check Stripe key and distinct e-book price IDs.");
    return { state: "unavailable" };
  }

  const catalog = new Map([
    [sensoryPrice, products.sensorySpace],
    [naturePrice, products.naturePlay],
  ]);

  try {
    const stripe = new Stripe(key);

    const session = await stripe.checkout.sessions.retrieve(id, {
      expand: ["line_items"],
    });

    if (session.mode !== "payment" || session.status !== "complete") {
      return { state: "invalid" };
    }

    if (session.payment_status !== "paid") {
      return { state: "pending" };
    }

    const items = session.line_items;

    if (!items || items.has_more) {
      return { state: "unavailable" };
    }

    const matches = items.data.filter(
      (item) => item.quantity > 0 && catalog.has(item.price?.id)
    );

    if (matches.length !== 1) {
      return { state: "other" };
    }

    return {
      state: "ready",
      product: catalog.get(matches[0].price.id),
    };
  } catch (error) {
    if (error.code === "resource_missing") {
      return { state: "invalid" };
    }

    console.error("Purchase verification failed", error.type, error.code);

    return { state: "unavailable" };
  }
}
