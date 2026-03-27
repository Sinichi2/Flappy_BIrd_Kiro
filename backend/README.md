# Flappy Kiro — Backend

REST API for player score persistence, built with Node.js, Express, and MySQL.

## Prerequisites

- [Node.js](https://nodejs.org/) v20 LTS or later
- [MySQL](https://dev.mysql.com/downloads/) v8.0 or later, running locally

## Setup

### 1. Create the database

Log in to MySQL and run the schema script:

```bash
mysql -u root -p < db/schema.sql
```

This creates the `flappy_kiro` database and `players` table.

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and fill in your MySQL credentials:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=flappy_kiro
PORT=3001
RATE_LIMIT_MAX=10
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
npm start
```

Expected output:
```
info: Database connection verified
info: Flappy Kiro API listening on port 3001
```

The server will exit immediately if it cannot connect to MySQL — check your `.env` credentials and ensure MySQL is running.

## API Endpoints

### `POST /scores`
Submit or update a player's score. Only saves if the new score is higher than the existing best.

**Request body:**
```json
{ "username": "alice", "score": 10 }
```

- `username`: 1–32 characters, letters/numbers/underscore only
- `score`: non-negative integer

**Responses:** `200 OK` on success, `400` on validation error, `429` if rate limited.

---

### `GET /scores`
Returns all players ranked from lowest to highest score.

**Response:**
```json
[
  { "username": "alice", "score": 3 },
  { "username": "bob",   "score": 15 }
]
```

## Project Structure

```
backend/
├── server.js               # Express app entry point
├── package.json            # Dependencies (all pinned)
├── .env.example            # Environment variable template
├── db/
│   └── schema.sql          # MySQL schema
└── src/
    ├── routes/
    │   └── scoreRoutes.js      # Route definitions
    ├── controllers/
    │   └── scoreController.js  # Request handling and validation
    ├── services/
    │   └── scoreService.js     # Business logic
    ├── repositories/
    │   └── scoreRepository.js  # MySQL queries
    ├── db/
    │   └── connection.js       # MySQL connection pool
    ├── middleware/
    │   ├── securityHeaders.js  # HTTP security headers
    │   ├── rateLimiter.js      # Rate limiting (10 req/min)
    │   └── errorHandler.js     # Global error handler
    └── utils/
        └── logger.js           # Structured logging (winston)
```

## Development

Run with auto-restart on file changes (Node.js v20+):

```bash
npm run dev
```

## Troubleshooting

| Problem | Fix |
|---|---|
| `Cannot connect to database` | Ensure MySQL is running; verify `.env` credentials |
| `EADDRINUSE` on port 3001 | Change `PORT` in `.env` or stop the conflicting process |
| `npm install` fails | Upgrade to Node.js v20 LTS |
