import Link from "next/link";
import DownloadButton from "./DownloadButton";
import { verifyPurchase } from "./verify";
import styles from "./purchase.module.css";

export const metadata = {
  title: "Your Purchase | N Is for Nature Play",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

const messages = {
  ready: [
    "Your PDF is ready",
    "Your download should start automatically. If it doesn’t, use the button below.",
  ],
  pending: [
    "Waiting for payment confirmation",
    "Refresh this page in a moment. Please don’t pay again.",
  ],
  invalid: [
    "We couldn’t verify this link",
    "Check that you opened the full link from checkout. If you’ve already paid, contact Jena for help.",
  ],
  other: [
    "Thank you for your purchase",
    "Your payment went through. Please contact Jena for help accessing your purchase.",
  ],
  unavailable: [
    "We couldn’t check your order",
    "Refresh this page in a moment. If you’ve already paid, please don’t pay again.",
  ],
};

export default async function PurchaseSuccessPage({ searchParams }) {
  const { session_id: id } = await searchParams;

  const result = await verifyPurchase(id);

  console.log("Purchase verification:", result);

  const { state, product } = result;

  const [title, message] = messages[state] ?? messages.unavailable;

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="purchase-title">
        <p className={styles.brand}>N Is for Nature Play</p>

        <h1 id="purchase-title">{title}</h1>

        {state === "ready" && <h2>{product.title}</h2>}

        <p>{message}</p>

        {state === "ready" && <DownloadButton sessionId={id} />}

        <footer>
          Need help? <Link href="/contact-us">Contact Jena</Link>
        </footer>
      </section>
    </main>
  );
}
