# Backend - Tech Stack Decisions

| Concern | Decision | Rationale |
|---|---|---|
| Runtime | Node.js (LTS) | Lightweight, fast for I/O-bound API; matches JS frontend ecosystem |
| Framework | Express 4 | Minimal, well-understood; sufficient for 2 endpoints |
| MySQL driver | mysql2 | Promise-based, supports connection pooling, parameterised queries |
| Logging | winston | Structured JSON logging; configurable levels; SECURITY-03 compliant |
| Rate limiting | express-rate-limit | Simple, zero-config rate limiter for Express; SECURITY-11 |
| Input validation | express-validator | Declarative validation middleware; SECURITY-05 |
| Env config | dotenv | Standard `.env` file loading; keeps credentials out of source |
| Async error handling | express-async-errors | Patches Express to catch async route errors automatically; SECURITY-15 |
| Dependencies | Pinned exact versions in package.json + package-lock.json | SECURITY-10 |
