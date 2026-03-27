# Code Generation Plan — Unit 2: Backend

## Unit Context
- **Location**: `/aidlc-workshop/backend/`
- **Tech**: Node.js, Express, mysql2, winston, express-rate-limit, express-validator, dotenv, express-async-errors
- **Database**: MySQL local, port 3306, database `flappy_kiro`
- **API Port**: 3001
- **Stories covered**: FR-07 (score persistence, scoreboard API, lazy loading support)

---

## Steps

- [ ] **Step 1 — Project Structure & package.json**
  - Create `backend/package.json` with all dependencies pinned to exact versions (SECURITY-10)
  - Create `backend/.env.example` — template with DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, PORT, RATE_LIMIT_MAX
  - Create `backend/.gitignore` — excludes `.env`, `node_modules/`
  - Create directory structure: `backend/src/routes/`, `backend/src/controllers/`, `backend/src/services/`, `backend/src/repositories/`, `backend/src/db/`, `backend/src/middleware/`, `backend/src/utils/`, `backend/db/`

- [ ] **Step 2 — Database Schema**
  - Create `backend/db/schema.sql`
  - `CREATE DATABASE IF NOT EXISTS flappy_kiro`
  - `CREATE TABLE IF NOT EXISTS players (username VARCHAR(32) PRIMARY KEY, score INT NOT NULL DEFAULT 0)`

- [ ] **Step 3 — Logger**
  - Create `backend/src/utils/logger.js`
  - winston logger: JSON format, timestamp, levels info/warn/error (SECURITY-03)

- [ ] **Step 4 — Database Connection**
  - Create `backend/src/db/connection.js`
  - mysql2/promise pool, connectionLimit=5, config from .env
  - Exported as singleton pool

- [ ] **Step 5 — Score Repository**
  - Create `backend/src/repositories/scoreRepository.js`
  - upsert(username, score) — parameterised INSERT ... ON DUPLICATE KEY UPDATE
  - findAllOrderedByScore() — SELECT ORDER BY score ASC

- [ ] **Step 6 — Score Service**
  - Create `backend/src/services/scoreService.js`
  - upsertScore(username, score) → calls repository
  - getScoreboard() → calls repository

- [ ] **Step 7 — Score Controller**
  - Create `backend/src/controllers/scoreController.js`
  - submitScore(req, res, next) — runs express-validator checks, calls service, returns 200/400
  - getScoreboard(req, res, next) — calls service, returns 200

- [ ] **Step 8 — Routes**
  - Create `backend/src/routes/scoreRoutes.js`
  - POST /scores → rateLimiter → scoreController.submitScore
  - GET /scores → scoreController.getScoreboard

- [ ] **Step 9 — Middleware**
  - Create `backend/src/middleware/securityHeaders.js` — sets Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy (SECURITY-04)
  - Create `backend/src/middleware/rateLimiter.js` — express-rate-limit, 10 req/min (SECURITY-11)
  - Create `backend/src/middleware/errorHandler.js` — global error handler, logs full error, returns generic 500 (SECURITY-15)

- [ ] **Step 10 — Express App & Server Entry Point**
  - Create `backend/server.js`
  - Register middleware stack in order: securityHeaders, json body parser (1kb limit), cors, routes, errorHandler
  - Fail-fast DB check on startup
  - Listen on PORT from .env (default 3001)

- [ ] **Step 11 — Code Summary**
  - Create `aidlc-docs/construction/backend/code/code-summary.md`
  - List all created files with one-line descriptions

---

## Story Traceability

| Story/Requirement | Steps |
|---|---|
| FR-07: Score submission (POST /scores, upsert) | 2, 4, 5, 6, 7, 8, 10 |
| FR-07: Scoreboard retrieval (GET /scores, ascending) | 5, 6, 7, 8 |
| FR-07: MySQL schema | 2 |
| SECURITY-03: Structured logging | 3 |
| SECURITY-04: HTTP security headers | 9 |
| SECURITY-05: Input validation | 7 |
| SECURITY-09: Generic error responses | 9 |
| SECURITY-10: Dependency pinning | 1 |
| SECURITY-11: Rate limiting | 8, 9 |
| SECURITY-15: Global error handler | 9, 10 |
