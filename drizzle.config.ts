/**
 * Drizzle Kit configuration for migrations
 */

import type { Config } from 'drizzle-kit';

export default {
  schema: './lib/db/schema.ts',
  out: './drizzle',
  dialect: 'mysql',
  dbCredentials: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'mhforrest_dev',
    password: process.env.DB_PASSWORD || 'onedeV1511pq',
    database: process.env.DB_NAME || 'mhforrest_db',
  },
} satisfies Config;
