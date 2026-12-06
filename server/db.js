import pg from 'pg';

const { Pool } = pg;

export function getPool() {
  if (!process.env.DATABASE_URL) {
    const error = new Error('DATABASE_URL is not configured.');
    error.code = 'DB_CONFIG_MISSING';
    throw error;
  }

  if (!globalThis.portfolioDatabasePool) {
    globalThis.portfolioDatabasePool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 10000,
    });
  }

  return globalThis.portfolioDatabasePool;
}

export function reportDatabaseError(res, error, operation) {
  if (error.code === 'DB_CONFIG_MISSING') {
    return res.status(503).json({
      error: 'The database is not configured. Set DATABASE_URL on the server.',
    });
  }

  console.error(`${operation} failed`, { code: error.code ?? 'unknown' });
  return res.status(500).json({ error: 'The request could not be completed.' });
}
