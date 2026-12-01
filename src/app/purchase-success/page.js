import Link from "next/link";

export const metadata = {
  title: "Your Purchase | N Is for Nature Play",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PurchaseSuccessPage() {
  // TODO: Read session_id from searchParams.
  // TODO: Retrieve the session from Stripe on the server.
  // TODO: Verify payment status and identify the purchased product.
  // TODO: Show confirmation and the protected download link.

  return (
    <main>
      <section>
        <h1>Your E-Book Purchase</h1>

        <p>Purchase confirmation and downloads are not available here yet.</p>

        <p>If you need help with an order, please contact us.</p>

        <Link href="/contact-us">Contact Jena</Link>
      </section>
    </main>
  );
}
