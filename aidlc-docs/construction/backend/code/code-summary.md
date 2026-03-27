# Backend Code Summary

## Created Files

| File | Description |
|---|---|
| `backend/package.json` | All dependencies pinned to exact versions (SECURITY-10) |
| `backend/.env.example` | Environment variable template (DB credentials, port, rate limit) |
| `backend/.gitignore` | Excludes .env and node_modules |
| `backend/db/schema.sql` | MySQL schema: flappy_kiro DB + players table |
| `backend/server.js` | Express app bootstrap, middleware stack, fail-fast DB check |
| `backend/src/utils/logger.js` | Winston structured logger (SECURITY-03) |
| `backend/src/db/connection.js` | mysql2 connection pool singleton |
| `backend/src/repositories/scoreRepository.js` | upsert (ON DUPLICATE KEY UPDATE), findAllOrderedByScore |
| `backend/src/services/scoreService.js` | upsertScore, getScoreboard business logic |
| `backend/src/controllers/scoreController.js` | submitScore, getScoreboard request handlers |
| `backend/src/routes/scoreRoutes.js` | POST /scores (+ rate limiter + validation), GET /scores |
| `backend/src/middleware/securityHeaders.js` | Sets X-Content-Type-Options, X-Frame-Options, Referrer-Policy, CSP (SECURITY-04) |
| `backend/src/middleware/rateLimiter.js` | 10 req/min per IP on POST /scores (SECURITY-11) |
| `backend/src/middleware/errorHandler.js` | Global error handler — logs full error, returns generic 500 (SECURITY-15) |
