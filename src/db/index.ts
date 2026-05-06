import { drizzle } from "drizzle-orm/node-postgres";
import { Client } from "pg";
import * as schema from "./schema";

const client = new Client({
  connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_ML1mfH8hTIkd@ep-bold-fire-aowt03ar-pooler.c-2.ap-southeast-1.aws.neon.tech/neondb?sslmode=require",
});

// We need to connect, but in Next.js Server Actions/Routes we usually want a singleton
// For simplicity in this env:
client.connect().catch(err => console.error("DB Connection Error", err));

export const db = drizzle(client, { schema });
