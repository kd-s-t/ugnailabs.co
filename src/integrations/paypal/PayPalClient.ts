import {
  PAYPAL_ENV_KEYS,
  paypalApiBase,
  resolvePayPalMode,
  type PayPalMode,
} from "./constants";

type TokenCache = { accessToken: string; expiresAtMs: number };

export class PayPalClient {
  private tokenCache: TokenCache | null = null;
  private readonly mode: PayPalMode;

  constructor(options?: { mode?: PayPalMode }) {
    this.mode = options?.mode ?? resolvePayPalMode();
  }

  private credentials() {
    const clientId = process.env[PAYPAL_ENV_KEYS.clientId]?.trim() || "";
    const secret = process.env[PAYPAL_ENV_KEYS.clientSecret]?.trim() || "";
    if (!clientId || !secret) {
      throw new Error("Missing PAYPAL_CLIENT_ID or PAYPAL_CLIENT_SECRET");
    }
    return { clientId, secret };
  }

  async getAccessToken(): Promise<string> {
    const now = Date.now();
    if (this.tokenCache && this.tokenCache.expiresAtMs > now + 30_000) {
      return this.tokenCache.accessToken;
    }
    const { clientId, secret } = this.credentials();
    const basic = Buffer.from(`${clientId}:${secret}`).toString("base64");
    const res = await fetch(`${paypalApiBase(this.mode)}/v1/oauth2/token`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
    });
    const body = (await res.json()) as {
      access_token?: string;
      expires_in?: number;
      error_description?: string;
    };
    if (!res.ok || !body.access_token) {
      throw new Error(body.error_description || `PayPal OAuth failed (${res.status})`);
    }
    this.tokenCache = {
      accessToken: body.access_token,
      expiresAtMs: now + (body.expires_in ?? 300) * 1000,
    };
    return body.access_token;
  }

  private async api<T>(path: string, init?: RequestInit & { json?: unknown }) {
    const token = await this.getAccessToken();
    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      ...(init?.headers as Record<string, string> | undefined),
    };
    let body = init?.body;
    if (init?.json !== undefined) {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(init.json);
    }
    const res = await fetch(`${paypalApiBase(this.mode)}${path}`, {
      ...init,
      headers,
      body,
    });
    const text = await res.text();
    const parsed = text ? (JSON.parse(text) as unknown) : null;
    if (!res.ok) {
      const err = parsed as { message?: string; details?: { description?: string }[] } | null;
      throw new Error(
        err?.details?.[0]?.description ||
          err?.message ||
          `PayPal API ${path} failed (${res.status})`,
      );
    }
    return parsed as T;
  }

  async createOrder(params: {
    referenceId: string;
    amount: number;
    currency: string;
    description: string;
    returnUrl: string;
    cancelUrl: string;
  }) {
    const currency = params.currency.toUpperCase();
    const amountValue =
      currency === "PHP"
        ? Math.round(params.amount).toFixed(0)
        : params.amount.toFixed(2);

    const order = await this.api<{
      id?: string;
      links?: { rel?: string; href?: string }[];
    }>("/v2/checkout/orders", {
      method: "POST",
      json: {
        intent: "CAPTURE",
        purchase_units: [
          {
            reference_id: params.referenceId.slice(0, 127),
            description: params.description.slice(0, 127),
            amount: { currency_code: currency, value: amountValue },
          },
        ],
        application_context: {
          brand_name: "Evo",
          landing_page: "NO_PREFERENCE",
          user_action: "PAY_NOW",
          return_url: params.returnUrl,
          cancel_url: params.cancelUrl,
        },
      },
    });

    const orderId = order.id;
    const approveUrl = order.links?.find((l) => l.rel === "approve")?.href;
    if (!orderId || !approveUrl) {
      throw new Error("PayPal did not return an approve URL");
    }
    return { orderId, approveUrl };
  }

  async captureOrder(orderId: string) {
    const capture = await this.api<{
      id?: string;
      status?: string;
      payer?: { email_address?: string };
      purchase_units?: {
        payments?: { captures?: { id?: string; status?: string }[] };
      }[];
    }>(`/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
      method: "POST",
      json: {},
    });
    const captureId =
      capture.purchase_units?.[0]?.payments?.captures?.[0]?.id ?? null;
    const payerEmail = capture.payer?.email_address?.trim() ?? "";
    return {
      orderId: capture.id ?? orderId,
      status: capture.status ?? "UNKNOWN",
      captureId,
      payerEmail,
    };
  }
}
