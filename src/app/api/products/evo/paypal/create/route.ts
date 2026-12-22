import { NextResponse } from "next/server";
import { PayPalClient } from "@/integrations/paypal/PayPalClient";
import { appOrigin } from "@/integrations/paypal/origin";

export async function POST(request: Request) {
  const origin = appOrigin(request);
  try {
    const client = new PayPalClient();
    const result = await client.createOrder({
      referenceId: "evo",
      amount: 99,
      currency: "USD",
      description: "Evo",
      returnUrl: `${origin}/api/products/evo/paypal/return`,
      cancelUrl: `${origin}/products/evo?cancelled=1`,
    });
    return NextResponse.redirect(result.approveUrl, 303);
  } catch (e) {
    const message = e instanceof Error ? e.message : "PayPal failed";
    return NextResponse.redirect(
      new URL(`/products/evo?error=${encodeURIComponent(message)}`, origin),
      303,
    );
  }
}
