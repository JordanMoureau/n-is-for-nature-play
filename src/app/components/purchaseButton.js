"use client";

import { useState } from "react";

export default function PurchaseButton({
  productId,
  className,
  children = "Get the E-Book",
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handlePurchase() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      const data = await response.json();

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Unable to start checkout.");
      }

      window.location.assign(data.url);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={handlePurchase}
        disabled={loading}
        aria-busy={loading}
      >
        {loading ? "Opening checkout…" : children}
      </button>

      {error && <p role="alert">{error}</p>}
    </>
  );
}
