import { NextResponse } from "next/server";
import { PayPalClient } from "@/integrations/paypal/PayPalClient";
import { appOrigin } from "@/integrations/paypal/origin";
import { saveEvoPurchase } from "@/lib/evo-purchases";

export async function GET(request: Request) {
  const origin = appOrigin(request);
  const url = new URL(request.url);
  const orderId = url.searchParams.get("token");

  try {
    if (!orderId) throw new Error("Missing PayPal order");
    const client = new PayPalClient();
    const result = await client.captureOrder(orderId);
    if (result.status !== "COMPLETED" || !result.captureId) {
      throw new Error(`PayPal capture not completed (${result.status})`);
    }
    if (!result.payerEmail) {
      throw new Error("PayPal did not return a buyer email");
    }
    await saveEvoPurchase({
      buyerEmail: result.payerEmail,
      paypalPaymentId: result.captureId,
    });
    return NextResponse.redirect(new URL("/products/evo?paid=1", origin));
  } catch (e) {
    const message = e instanceof Error ? e.message : "PayPal capture failed";
    return NextResponse.redirect(
      new URL(`/products/evo?error=${encodeURIComponent(message)}`, origin),
    );
  }
}
