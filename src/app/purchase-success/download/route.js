import { readFile } from "node:fs/promises";
import path from "node:path";
import { verifyPurchase } from "../verify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
};

export async function GET(request) {
  const ids = new URL(request.url).searchParams.getAll("session_id");
  const { state, product } = await verifyPurchase(
    ids.length === 1 ? ids[0] : null
  );
  if (state !== "ready") {
    return new Response(
      "Download unavailable. Return to your purchase page and try again.",
      {
        status: state === "unavailable" ? 503 : 403,
        headers,
      }
    );
  }

  const filename = product.filename;
  try {
    const file = await readFile(path.join(process.cwd(), "private", filename));
    return new Response(file, {
      headers: {
        ...headers,
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error("Sensory Space PDF read failed", error.code);
    return new Response(
      "Your payment is confirmed. Please contact Jena for your PDF.",
      {
        status: 503,
        headers,
      }
    );
  }
}
