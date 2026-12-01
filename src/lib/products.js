import "server-only";

export const products = {
  "nature-play-for-the-seven-senses": {
    name: "Nature Play for the 7 Senses",
    stripePriceId: process.env.STRIPE_PRICE_SEVEN_SENSES || null,
    downloadFile: null,
  },
  "sensory-space-make-over": {
    name: "Sensory Space Makeover",
    stripePriceId: process.env.STRIPE_PRICE_SENSORY_SPACE || null,
    downloadFile: null,
  },
};

export function getProduct(productId) {
  if (typeof productId !== "string" || !Object.hasOwn(products, productId)) {
    return null;
  }

  return products[productId];
}
