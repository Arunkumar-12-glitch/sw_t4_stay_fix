require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./config/database");

const app = express();
app.use(cors());
app.use(express.json());

const users = [];
const complaints = [];
let nextUserId = 1;
let nextComplaintId = 1;
let databaseReady = false;

const statuses = ["Open", "In Progress", "Resolved"];

function publicUser(user) {
  return {
    id: user.id,
    role: user.role,
    full_name: user.full_name,
    email: user.email,
    mobile_number: user.mobile_number,
    operator_name: user.operator_name,
    hostel_name: user.hostel_name,
    hostel_contact_number: user.hostel_contact_number,
    address: user.address,
  };
}

function signToken(user) {
  const secret = process.env.JWT_SECRET || "stayfix-development-secret";
  return jwt.sign({ sub: user.id, role: user.role, email: user.email }, secret, { expiresIn: "7d" });
}

function normalizeStatus(status) {
  if (typeof status !== "string") return null;
  const match = statuses.find((item) => item.toLowerCase() === status.trim().toLowerCase());
  return match || null;
}

const HEALTH_CHECK_TIMEOUT_MS = Number(process.env.HEALTH_CHECK_TIMEOUT_MS) || 3000;

async function withTimeout(promise, timeoutMs) {
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("Health check timed out")), timeoutMs);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function checkDatabase() {
  if (!db.pool) return "disconnected";
  try {
    await withTimeout(db.query("SELECT 1"), HEALTH_CHECK_TIMEOUT_MS);
    return "connected";
  } catch {
    return "disconnected";
  }
}

async function checkFrontend() {
  const frontendUrl = process.env.FRONTEND_URL || "http://frontend:3000";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), HEALTH_CHECK_TIMEOUT_MS);
  try {
    const healthUrl = new URL("/api/health", frontendUrl);
    const response = await fetch(healthUrl, {
      method: "GET",
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    return response.ok ? "connected" : "disconnected";
  } catch {
    return "disconnected";
  } finally {
    clearTimeout(timer);
  }
}

// Comprehensive system health check (backend + database + frontend)
app.get("/api/health", async (_req, res) => {
  const [database, frontend] = await Promise.all([
    checkDatabase(),
    checkFrontend(),
  ]);
  const backend = "connected";
  const isHealthy = database === "connected" && frontend === "connected";

  res.set("Cache-Control", "no-store").status(isHealthy ? 200 : 503).json({
    status: isHealthy ? "ok" : "degraded",
    database,
    frontend,
    backend,
  });
});

// Backend readiness endpoint for Docker health checks (independent of frontend)
app.get("/health", async (_req, res) => {
  const database = await checkDatabase();
  const isReady = database === "connected";

  res.set("Cache-Control", "no-store").status(isReady ? 200 : 503).json({
    status: isReady ? "ok" : "degraded",
    database,
    backend: "connected",
  });
});

app.post(["/api/auth/signup", "/api/signup"], async (req, res) => {
  const body = req.body || {};
  const role = body.role;

  if (!["resident", "operator"].includes(role)) {
    return res.status(400).json({ error: "Role must be resident or operator." });
  }

  const email = role === "resident" ? body.email : body.hostelEmail;
  const password = body.password;
  if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ error: "A valid email address is required." });
  }
  if (typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ error: "Password must be at least 8 characters." });
  }

  const normalizedEmail = email.trim().toLowerCase();
  try {
    const password_hash = await bcrypt.hash(password, 10);
    let user;

    if (databaseReady) {
      const result = await db.query(
        `INSERT INTO users (
          role, full_name, email, mobile_number, operator_name, hostel_name,
          hostel_contact_number, address, password_hash
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
        RETURNING id, role, full_name, email, mobile_number, operator_name,
          hostel_name, hostel_contact_number, address`,
        [
          role,
          role === "resident" ? body.fullName || null : null,
          normalizedEmail,
          role === "resident" ? body.mobileNumber || null : null,
          role === "operator" ? body.operatorName || null : null,
          role === "operator" ? body.hostelName || null : null,
          role === "operator" ? body.hostelContactNumber || null : null,
          role === "operator" ? body.address || null : null,
          password_hash,
        ]
      );
      user = result.rows[0];
    } else {
      if (users.some((item) => item.email === normalizedEmail)) {
        return res.status(409).json({ error: "An account with this email already exists." });
      }
      user = {
        id: nextUserId++,
        role,
        full_name: role === "resident" ? body.fullName || null : null,
        email: normalizedEmail,
        mobile_number: role === "resident" ? body.mobileNumber || null : null,
        operator_name: role === "operator" ? body.operatorName || null : null,
        hostel_name: role === "operator" ? body.hostelName || null : null,
        hostel_contact_number: role === "operator" ? body.hostelContactNumber || null : null,
        address: role === "operator" ? body.address || null : null,
      };
      users.push({ ...user, password_hash });
    }

    return res.status(201).json({ user: publicUser(user), token: signToken(user) });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ error: "An account with this email already exists." });
    }
    return res.status(500).json({ error: "Unable to create account." });
  }
});

app.post(["/api/auth/login", "/api/login"], async (req, res) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = req.body?.password;
  if (!email || typeof password !== "string") {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    let user;
    if (databaseReady) {
      const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
      user = result.rows[0];
    } else {
      user = users.find((item) => item.email === email);
    }
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: "Invalid email or password." });
    }
    return res.json({ user: publicUser(user), token: signToken(user) });
  } catch {
    return res.status(500).json({ error: "Unable to login." });
  }
});

app.get("/api/complaints", async (req, res) => {
  const status = req.query.status ? normalizeStatus(String(req.query.status)) : null;
  if (req.query.status && !status) {
    return res.status(400).json({ error: "Invalid status value." });
  }

  try {
    if (databaseReady) {
      const params = status ? [status] : [];
      const result = await db.query(
        `SELECT id, resident_name, room_number, category, description, status, created_at
         FROM complaints ${status ? "WHERE status = $1" : ""}
         ORDER BY created_at DESC, id DESC`,
        params
      );
      return res.json(result.rows);
    }
    const rows = status ? complaints.filter((item) => item.status === status) : complaints;
    return res.json([...rows].reverse());
  } catch {
    return res.status(500).json({ error: "Unable to retrieve complaints." });
  }
});

app.post("/api/complaints", async (req, res) => {
  const body = req.body || {};
  const resident_name = typeof body.residentName === "string" ? body.residentName.trim()
    : typeof body.resident_name === "string" ? body.resident_name.trim()
      : typeof body.name === "string" ? body.name.trim() : "";
  const room_number = typeof body.roomNumber === "string" ? body.roomNumber.trim()
    : typeof body.room_number === "string" ? body.room_number.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";

  if (!resident_name || !room_number || !category || !description) {
    return res.status(400).json({
      error: "Resident name, room number, category and description are required.",
    });
  }

  try {
    if (databaseReady) {
      const result = await db.query(
        `INSERT INTO complaints (resident_name, room_number, category, description)
         VALUES ($1,$2,$3,$4)
         RETURNING id, resident_name, room_number, category, description, status, created_at`,
        [resident_name, room_number, category, description]
      );
      return res.status(201).json(result.rows[0]);
    }
    const complaint = {
      id: nextComplaintId++,
      resident_name,
      room_number,
      category,
      description,
      status: "Open",
      created_at: new Date().toISOString(),
    };
    complaints.push(complaint);
    return res.status(201).json(complaint);
  } catch {
    return res.status(500).json({ error: "Unable to create complaint." });
  }
});

app.put(["/api/complaints/:id/status", "/api/complaints/:id"], updateComplaintStatus);
app.patch(["/api/complaints/:id/status", "/api/complaints/:id"], updateComplaintStatus);

async function updateComplaintStatus(req, res) {
  const status = normalizeStatus(req.body?.status);
  if (!status) return res.status(400).json({ error: "Invalid status value." });
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: "Invalid complaint id." });

  try {
    if (databaseReady) {
      const result = await db.query(
        `UPDATE complaints SET status = $1, updated_at = NOW()
         WHERE id = $2
         RETURNING id, resident_name, room_number, category, description, status, created_at`,
        [status, id]
      );
      if (!result.rows[0]) return res.status(404).json({ error: "Complaint not found." });
      return res.json(result.rows[0]);
    }
    const complaint = complaints.find((item) => item.id === id);
    if (!complaint) return res.status(404).json({ error: "Complaint not found." });
    complaint.status = status;
    return res.json(complaint);
  } catch {
    return res.status(500).json({ error: "Unable to update complaint." });
  }
}

app.get("/api/complaints/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: "Invalid complaint id." });

  try {
    if (databaseReady) {
      const result = await db.query(
        `SELECT id, resident_name, room_number, category, description, status, created_at
         FROM complaints WHERE id = $1`,
        [id]
      );
      if (!result.rows[0]) return res.status(404).json({ error: "Complaint not found." });
      return res.json(result.rows[0]);
    }
    const complaint = complaints.find((item) => item.id === id);
    if (!complaint) return res.status(404).json({ error: "Complaint not found." });
    return res.json(complaint);
  } catch {
    return res.status(500).json({ error: "Unable to retrieve complaint." });
  }
});

app.use((req, res) => res.status(404).json({ error: "Route not found." }));
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error." });
});

let databaseInitPromise = null;

async function setDatabaseReady() {
  if (!db.pool) return;
  if (databaseReady) return;
  if (!databaseInitPromise) {
    databaseInitPromise = db
      .initializeDatabase()
      .then((ready) => {
        databaseReady = ready;
      })
      .catch((error) => {
        databaseInitPromise = null;
        console.error(`Database initialization failed: ${error.message}`);
      });
  }
  await databaseInitPromise;
}

setDatabaseReady();

module.exports = { app, setDatabaseReady };