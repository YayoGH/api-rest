import { Pool, type QueryResultRow } from 'pg';
import { env } from '../config/env.js';

function shouldUseSsl(connectionString: string) {
  return connectionString.includes('supabase.co') || connectionString.includes('sslmode=require');
}

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  ssl: shouldUseSsl(env.DATABASE_URL) ? { rejectUnauthorized: false } : undefined,
  max: 10,
  idleTimeoutMillis: 30000
});

export async function query<T extends QueryResultRow>(text: string, params: unknown[] = []) {
  return pool.query<T>(text, params);
}
