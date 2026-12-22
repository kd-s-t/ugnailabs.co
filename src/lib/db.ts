import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL?.trim();
if (!connectionString) {
  throw new Error("Missing DATABASE_URL");
}

export const db = new Pool({ connectionString });
