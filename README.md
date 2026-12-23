# StayFix – Hostel Complaint Tracking System

StayFix is a full-stack hostel complaint tracking system with a reliable DevOps workflow. It replaces informal reporting channels (like WhatsApp messages or verbal conversations) with a centralized platform where hostel residents can submit maintenance issues and track their progress, while hostel operators can manage and update complaint statuses.

---

## Team 04

- **Project Duration:** 21 December 2026 – 3 January 2027 (2 Weeks)
- **Faculty Reviewer / Mentor:** Anubhav Dixit
- **Status:** In Progress

| Team Member | Responsibilities |
| :--- | :--- |
| **Vantakula Durga Sai Mukesh** | Frontend development, Docker, Docker Compose, and Nginx configuration |
| **Arun Kumar** | Backend development, GitHub Actions, CI workflow, testing, and shell scripting |
| **Syed Mohammed** | Backend API development, PostgreSQL integration, health checks, documentation, and deployment runbook |

---

## Features

- **Complaint Submission:** Residents can submit complaints with their name, room number, category, and description.
- **Complaint Viewing:** Centralized list displaying complaint ID, resident name, room number, category, description, status, and creation date.
- **Status Management:** Operators can update complaint statuses between `Open`, `In Progress`, and `Resolved`.
- **Input Validation:** Validates required fields and rejects invalid inputs or status values.
- **Persistent Storage:** Complaint records are stored in PostgreSQL using a named Docker volume (`postgres_data`).
- **Reverse Proxy & Single Entry Point:** Nginx routes frontend (`/`) and backend API (`/api/`) requests through `http://localhost:8080`.
- **Automated CI:** GitHub Actions builds the app, starts the full Docker Compose stack, waits for health checks, and runs integration tests.
- **Health Checks & Version Restoration:** Built-in health checks for all services and documented rollback procedure using versioned Docker image tags (e.g., `v1.0.0`).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js, Vite |
| **Backend** | Node.js, Express.js |
| **Database** | PostgreSQL |
| **Containerisation** | Docker, Docker Compose |
| **Reverse Proxy** | Nginx |
| **CI/CD** | GitHub Actions |
| **Scripting** | Shell Scripting |
| **Version Control** | Git, GitHub |

---

## Architecture

The application runs as four separate Docker Compose services:

| Service | Container Port | Host Port | Depends On | Health Check |
| :--- | :--- | :--- | :--- | :--- |
| `db` | `5432` | Not exposed | None | `pg_isready` |
| `backend` | `3000` | Not exposed | `db` (healthy) | `GET /api/health` (HTTP 200) |
| `frontend` | `80` | Not exposed | None | `GET /` (HTTP 200) |
| `nginx` | `80` | `8080` | `frontend`, `backend` (healthy) | `GET /` (HTTP 200) |

- **Entry Point:** `http://localhost:8080`
- **Backend Health Endpoint:** `http://localhost:8080/api/health`
- **Persistent Volume:** `postgres_data` mounted at `/var/lib/postgresql/data`

---

## Project Structure

```text
sw_t4_stay_fix/
├── .github/          # GitHub Actions CI workflows
├── backend/          # Node.js & Express API
├── database/         # PostgreSQL init scripts (init.sql)
├── docs/             # PRD and Problem Statement
├── frontend/         # React & Vite application
├── nginx/            # Nginx reverse proxy config (default.conf)
├── .env.example      # Sample environment variables
├── compose.yaml      # Docker Compose configuration
├── compose.dev.yaml  # Development Compose configuration
└── README.md
