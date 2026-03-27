# Performance Test Instructions — Flappy Kiro

## Performance Requirements (from NFR)

| Metric | Target |
|---|---|
| Scoreboard response time | < 200ms on localhost |
| Score submission response time | < 200ms on localhost |
| Game loop frame rate | 60 FPS stable |

---

## Backend API Performance

### Prerequisites

```bash
# Install hey (lightweight HTTP load tester)
# macOS: brew install hey
# Linux: go install github.com/rakyll/hey@latest
# Or use: npx autocannon
```

### Test 1 — GET /scores throughput

```bash
hey -n 200 -c 10 http://localhost:3001/scores
```

Expected:
- Average response time < 200ms
- 0 errors

### Test 2 — POST /scores throughput

```bash
hey -n 100 -c 5 -m POST \
  -H "Content-Type: application/json" \
  -d '{"username":"perftest","score":1}' \
  http://localhost:3001/scores
```

Expected:
- Average response time < 200ms
- Note: rate limiter (10 req/min per IP) will trigger — use `-c 1` for sustained test without hitting limit

### Sustained test without rate limit trigger

```bash
# 50 sequential requests (1 concurrent) — stays under rate limit
hey -n 50 -c 1 -m POST \
  -H "Content-Type: application/json" \
  -d '{"username":"perftest","score":1}' \
  http://localhost:3001/scores
```

---

## Frontend Game Loop Performance

Open browser DevTools → Performance tab:

1. Start recording
2. Play the game for 30 seconds
3. Stop recording
4. Check **Frames** section

Expected:
- Frame rate consistently at or near 60 FPS
- No long tasks (> 50ms) during normal gameplay
- No memory leaks (heap size stable over time)

---

## Cleanup

```bash
mysql -u root -p flappy_kiro -e "DELETE FROM players WHERE username='perftest';"
```
