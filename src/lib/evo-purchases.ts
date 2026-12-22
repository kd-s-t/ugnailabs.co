import { randomBytes } from "crypto";
import { db } from "@/lib/db";

const EVO_VERSION = "1.0";

function createSerialKey() {
  const raw = randomBytes(9).toString("hex").toUpperCase();
  return `EVO-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}-${raw.slice(12, 16)}`;
}

export async function saveEvoPurchase(input: {
  buyerEmail: string;
  paypalPaymentId: string;
}) {
  const serialKey = createSerialKey();
  await db.query(
    `INSERT INTO evo_purchases (buyer_email, serial_key, paypal_payment_id, version, purchased_at)
     VALUES ($1, $2, $3, $4, now())
     ON CONFLICT (paypal_payment_id) DO NOTHING`,
    [input.buyerEmail, serialKey, input.paypalPaymentId, EVO_VERSION],
  );
  const saved = await db.query<{ serial_key: string }>(
    "SELECT serial_key FROM evo_purchases WHERE paypal_payment_id = $1",
    [input.paypalPaymentId],
  );
  const stored = saved.rows[0]?.serial_key;
  if (!stored) {
    throw new Error("Evo purchase was not saved");
  }
  return stored;
}
