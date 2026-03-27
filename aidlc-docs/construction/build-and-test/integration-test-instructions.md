# Integration Test Instructions — Flappy Kiro

These tests verify the Frontend ↔ Backend ↔ MySQL chain works end-to-end.

## Prerequisites

- MySQL running with `flappy_kiro` database and `players` table created
- Backend running: `cd backend && npm start`
- Frontend served: `cd frontend && python3 -m http.server 8080`

---

## Scenario 1: Score Submission (POST /scores)

**What is tested**: Frontend submits a score → backend validates → MySQL upserts

### Steps

```bash
# Submit a new score
curl -s -X POST http://localhost:3001/scores \
  -H "Content-Type: application/json" \
  -d '{"username":"testplayer","score":5}' \
  -w "\nHTTP %{http_code}\n"
```

Expected: `HTTP 200`

```bash
# Verify it was stored
mysql -u root -p flappy_kiro -e "SELECT * FROM players WHERE username='testplayer';"
```

Expected: row with `username=testplayer, score=5`

```bash
# Submit a lower score — should NOT update
curl -s -X POST http://localhost:3001/scores \
  -H "Content-Type: application/json" \
  -d '{"username":"testplayer","score":2}' \
  -w "\nHTTP %{http_code}\n"

mysql -u root -p flappy_kiro -e "SELECT score FROM players WHERE username='testplayer';"
```

Expected: score still `5` (upsert rule: only update if higher)

```bash
# Submit a higher score — should update
curl -s -X POST http://localhost:3001/scores \
  -H "Content-Type: application/json" \
  -d '{"username":"testplayer","score":12}' \
  -w "\nHTTP %{http_code}\n"

mysql -u root -p flappy_kiro -e "SELECT score FROM players WHERE username='testplayer';"
```

Expected: score updated to `12`

---

## Scenario 2: Scoreboard Retrieval (GET /scores)

**What is tested**: Backend queries MySQL and returns scores ascending

### Steps

```bash
# Seed multiple players
curl -s -X POST http://localhost:3001/scores -H "Content-Type: application/json" -d '{"username":"alice","score":3}'
curl -s -X POST http://localhost:3001/scores -H "Content-Type: application/json" -d '{"username":"bob","score":15}'
curl -s -X POST http://localhost:3001/scores -H "Content-Type: application/json" -d '{"username":"carol","score":7}'

# Fetch scoreboard
curl -s http://localhost:3001/scores | python3 -m json.tool
```

Expected: JSON array ordered `alice(3) → carol(7) → bob(15)`

---

## Scenario 3: Input Validation (SECURITY-05)

```bash
# Empty username — expect 400
curl -s -X POST http://localhost:3001/scores \
  -H "Content-Type: application/json" \
  -d '{"username":"","score":5}' \
  -w "\nHTTP %{http_code}\n"

# Invalid characters — expect 400
curl -s -X POST http://localhost:3001/scores \
  -H "Content-Type: application/json" \
  -d '{"username":"bad name!","score":5}' \
  -w "\nHTTP %{http_code}\n"

# Negative score — expect 400
curl -s -X POST http://localhost:3001/scores \
  -H "Content-Type: application/json" \
  -d '{"username":"valid","score":-1}' \
  -w "\nHTTP %{http_code}\n"
```

All expected: `HTTP 400` with `{ "error": "..." }`

---

## Scenario 4: Rate Limiting (SECURITY-11)

```bash
# Send 11 rapid requests — 11th should be rate limited
for i in $(seq 1 11); do
  curl -s -o /dev/null -w "Request $i: HTTP %{http_code}\n" \
    -X POST http://localhost:3001/scores \
    -H "Content-Type: application/json" \
    -d '{"username":"ratetest","score":1}'
done
```

Expected: first 10 return `HTTP 200`, 11th returns `HTTP 429`

---

## Cleanup

```bash
mysql -u root -p flappy_kiro -e "DELETE FROM players WHERE username IN ('testplayer','alice','bob','carol','ratetest');"
```
