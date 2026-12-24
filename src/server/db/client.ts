/**
 * Database connection via Drizzle ORM + postgres.js (Supabase Postgres).
 */
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { getDatabaseUrl } from './config';
import * as schema from './schema';

const connectionString = getDatabaseUrl();

// Prepare-once statements can break with Supabase transaction pooler (port 6543).
const usePooler = /:6543\b/.test(connectionString);

const client = postgres(connectionString, {
  ssl: 'require',
  max: 10,
  prepare: !usePooler,
});

export const db = drizzle(client, { schema });

/**
 * Test database connection
 */
export async function testConnection(): Promise<boolean> {
  try {
    await client`select 1`;
    return true;
  } catch {
    return false;
  }
}

/**
 * Close database connection pool
 */
export async function closeConnection(): Promise<void> {
  await client.end({ timeout: 5 });
}
