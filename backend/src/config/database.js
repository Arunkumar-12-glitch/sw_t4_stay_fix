require("dotenv").config();

const { Pool } = require("pg");

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : false,
      connectionTimeoutMillis: Number(process.env.HEALTH_CHECK_TIMEOUT_MS) || 3000,
    })
  : null;

if (pool) {
  pool.on("error", (error) => {
    console.error(`PostgreSQL pool error: ${error.message}`);
  });
}

async function initializeDatabase() {
  if (!pool) return false;

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      role VARCHAR(20) NOT NULL CHECK (role IN ('resident', 'operator')),
      full_name VARCHAR(200),
      email VARCHAR(255) UNIQUE NOT NULL,
      mobile_number VARCHAR(30),
      operator_name VARCHAR(200),
      hostel_name VARCHAR(200),
      hostel_contact_number VARCHAR(30),
      address TEXT,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS complaints (
      id SERIAL PRIMARY KEY,
      resident_name VARCHAR(200) NOT NULL,
      room_number VARCHAR(50) NOT NULL,
      category VARCHAR(100) NOT NULL,
      description TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'Open'
        CHECK (status IN ('Open', 'In Progress', 'Resolved')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  return true;
}

async function query(text, params) {
  if (!pool) throw new Error("Database is not configured");
  return pool.query(text, params);
}

async function closeDatabase() {
  if (pool) await pool.end();
}

module.exports = { pool, initializeDatabase, query, closeDatabase };