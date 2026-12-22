export const PAYPAL_ENV_KEYS = {
  clientId: "PAYPAL_CLIENT_ID",
  clientSecret: "PAYPAL_CLIENT_SECRET",
  mode: "PAYPAL_MODE",
} as const;

export const PAYPAL_API_BASE = {
  sandbox: "https://api-m.sandbox.paypal.com",
  live: "https://api-m.paypal.com",
} as const;

export type PayPalMode = keyof typeof PAYPAL_API_BASE;

export function resolvePayPalMode(raw?: string | null): PayPalMode {
  const mode = (raw ?? process.env[PAYPAL_ENV_KEYS.mode] ?? "")
    .trim()
    .toLowerCase();
  if (mode === "live" || mode === "prod" || mode === "production") {
    return "live";
  }
  if (mode === "sandbox") {
    return "sandbox";
  }
  throw new Error("Missing PAYPAL_MODE");
}

export function paypalApiBase(mode?: PayPalMode): string {
  return PAYPAL_API_BASE[mode ?? resolvePayPalMode()];
}
