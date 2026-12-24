/**
 * Database configuration for Supabase (Postgres).
 *
 * Prefer a single connection string:
 *   DATABASE_URL=postgresql://postgres:PASSWORD@db.PROJECT_REF.supabase.co:5432/postgres
 *
 * Or the pooler URL from Supabase → Project Settings → Database.
 * SUPABASE_DB_URL is accepted as an alias for DATABASE_URL.
 */
import { env } from 'node:process';

/**
 * Resolve the Postgres connection URL for Supabase / any Postgres host.
 * @throws Error if no connection string is configured
 */
export function getDatabaseUrl(): string {
  const url = (env.DATABASE_URL || env.SUPABASE_DB_URL || '').trim();
  if (!url) {
    throw new Error(
      'Database not configured. Set DATABASE_URL (or SUPABASE_DB_URL) in .env — ' +
        'Supabase → Project Settings → Database → Connection string (URI).',
    );
  }

  if (!/^postgres(ql)?:\/\//i.test(url)) {
    throw new Error(
      'DATABASE_URL must be a Postgres URI starting with postgresql:// or postgres://',
    );
  }

  return url;
}
