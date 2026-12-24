import type { Request, Response } from 'express';
import { randomUUID } from 'node:crypto';
import { sql } from 'drizzle-orm';
import { db } from '@/server/db/client';
import { resourceSuggestion } from '@/server/db/schema';

// In-memory per-process rate limit: 5 suggestions / 60s / IP.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60_000;
const buckets = new Map<string, { count: number; resetAt: number }>();

function getVisitorIp(req: Request): string {
  const cfIp = req.headers['cf-connecting-ip'];
  if (typeof cfIp === 'string' && cfIp.trim()) return cfIp.trim();
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) return xff.split(',')[0]?.trim() ?? '';
  return req.socket?.remoteAddress ?? req.ip ?? 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    buckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (bucket.count >= RATE_LIMIT) return true;
  bucket.count++;
  return false;
}

let tableReady = false;

/**
 * Create the table on first use so a fresh host (e.g. Railway) works without a
 * manual `drizzle-kit push`. Mirrors the shape in schema.ts.
 */
async function ensureTable(): Promise<void> {
  if (tableReady) return;
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS resource_suggestion (
      id varchar(36) PRIMARY KEY,
      tool_name varchar(255) NOT NULL,
      url text,
      category varchar(100),
      note text,
      email varchar(255),
      created_at timestamp DEFAULT now()
    )
  `);
  tableReady = true;
}

export default async function handler(req: Request, res: Response): Promise<void> {
  const body = req.body as {
    toolName?: string;
    url?: string;
    category?: string;
    note?: string;
    email?: string;
    _gotcha?: string;
  };

  // Honeypot: bots fill hidden fields; humans never do.
  if (body?._gotcha) {
    res.status(200).json({ success: true });
    return;
  }

  const toolName = typeof body?.toolName === 'string' ? body.toolName.trim() : '';
  if (!toolName) {
    res.status(400).json({ success: false, error: 'Please enter the tool or resource name.' });
    return;
  }
  if (toolName.length > 255) {
    res.status(400).json({ success: false, error: 'Name is too long (max 255 characters).' });
    return;
  }

  const url = typeof body?.url === 'string' ? body.url.trim() : '';
  if (url && !/^https?:\/\/.+/i.test(url)) {
    res.status(400).json({ success: false, error: 'Link must start with http:// or https://' });
    return;
  }

  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
    return;
  }

  const category = typeof body?.category === 'string' ? body.category.trim().slice(0, 100) : '';
  const note = typeof body?.note === 'string' ? body.note.trim().slice(0, 2000) : '';

  if (isRateLimited(getVisitorIp(req))) {
    res.status(429).json({ success: false, error: 'Too many suggestions. Please try again shortly.' });
    return;
  }

  try {
    await ensureTable();
    await db.insert(resourceSuggestion).values({
      id: randomUUID(),
      toolName,
      url: url || null,
      category: category || null,
      note: note || null,
      email: email || null,
    });
    res.status(200).json({ success: true });
  } catch (err) {
    console.error('[resource-suggest] save failed:', err instanceof Error ? err.message : String(err));
    res.status(502).json({ success: false, error: 'Could not save your suggestion. Please try again.' });
  }
}
