# Build Instructions — Flappy Kiro

## Prerequisites

| Requirement | Details |
|---|---|
| Node.js | v20 LTS or later |
| npm | v10 or later (bundled with Node.js) |
| MySQL | v8.0 or later, running locally on port 3306 |
| Modern browser | Chrome, Firefox, Edge, or Safari (latest) |

---

## Step 1 — Set Up MySQL Database

```bash
# Log in to MySQL
mysql -u root -p

# Run the schema script
source /path/to/aidlc-workshop/backend/db/schema.sql

# Verify
USE flappy_kiro;
SHOW TABLES;
# Expected: players
```

---

## Step 2 — Configure Backend Environment

```bash
cd backend

# Copy the example env file
cp .env.example .env

# Edit .env and set your MySQL credentials
# DB_HOST=localhost
# DB_PORT=3306
# DB_USER=root
# DB_PASSWORD=<your_mysql_password>
# DB_NAME=flappy_kiro
# PORT=3001
# RATE_LIMIT_MAX=10
```

---

## Step 3 — Install Backend Dependencies

```bash
cd backend
npm install
```

Expected output: packages installed, `package-lock.json` created/updated. No audit errors for direct dependencies.

---

## Step 4 — Start the Backend Server

```bash
cd backend
npm start
```

Expected output:
```
info: Database connection verified
info: Flappy Kiro API listening on port 3001
```

If you see `Cannot connect to database — exiting`, verify MySQL is running and `.env` credentials are correct.

---

## Step 5 — Serve the Frontend

The frontend is plain HTML/JS — no build step required.

**Option A — Python simple server (recommended):**
```bash
cd frontend
python3 -m http.server 8080
```

**Option B — Node.js serve:**
```bash
npx serve frontend -p 8080
```

**Option C — Open directly (file://):**
Open `frontend/index.html` directly in your browser. Note: the CORS policy allows `null` origin for this case.

---

## Step 6 — Verify the Application

1. Open `http://localhost:8080` (or the file:// URL) in your browser
2. The start screen should appear with the Flappy Kiro title
3. The scoreboard should load (showing "No scores yet" on first run)
4. Enter a username and click Start — gameplay should begin

---

## Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| `Cannot connect to database` | MySQL not running or wrong credentials | Start MySQL; check `.env` values |
| Scoreboard shows "Could not load scores" | Backend not running or CORS issue | Ensure backend is on port 3001; check browser console |
| Assets not loading | Wrong path or server not running | Serve frontend via HTTP server, not file:// (or use Option C) |
| `npm install` fails | Node.js version too old | Upgrade to Node.js v20 LTS |
