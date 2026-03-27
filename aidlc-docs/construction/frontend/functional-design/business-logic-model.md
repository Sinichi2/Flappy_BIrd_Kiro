# Frontend - Business Logic Model

## Game Session Lifecycle

```
INIT
  Load assets (ghosty.png, jump.wav, game_over.wav)
  Show start screen
  Lazy-load scoreboard on demand

START
  Receive username from input
  Reset: Ghosty position, walls, score, speed
  Begin game loop (requestAnimationFrame)

GAME LOOP (each frame)
  dt = time since last frame (seconds)
  1. PhysicsEngine.update(dt)           -- apply gravity, update Y
  2. WallManager.update(dt, speed)      -- scroll walls, spawn, recycle
  3. score += WallManager.checkPassed(ghosty.x)
  4. DifficultyController.update(score) -- recalculate speed
  5. if CollisionDetector.check(ghosty, walls, canvasH): endGame()
  6. render()

END GAME
  Stop loop
  Play game_over.wav
  POST score to backend
  Show game over screen (score, personalHighScore)

RESTART
  Return to start screen (username pre-filled)
```

## Physics Model

### Constants
| Constant | Value | Rationale |
|---|---|---|
| `CANVAS_HEIGHT` | 600 px | Standard game canvas height |
| `GRAVITY` | 3750 px/s² | Derived: from midpoint (300px) to ground in 0.4s — `g = 2*300/0.4²` |
| `FLAP_STRENGTH` | 600 px/s | Upward velocity impulse on spacebar; calibrated to feel responsive against gravity |
| `MAX_FALL_SPEED` | 900 px/s | Terminal velocity cap to prevent instant-death at high fall speeds |

### Fall Behaviour
- Without input, Ghosty falls from the vertical midpoint (y=300) to the ground (y=600) in **~0.4 seconds**
- `velocity += GRAVITY * dt` each frame
- `velocity = min(velocity, MAX_FALL_SPEED)` — terminal velocity cap
- `y += velocity * dt`

### Flap Behaviour
- On spacebar `keydown`: `velocity = -FLAP_STRENGTH` (negative = upward)
- One flap per keydown event (no hold-to-fly)

### Boundary Conditions
- **Ground**: `y + ghostyHeight >= CANVAS_HEIGHT` → collision
- **Ceiling**: `y <= 0` → collision (Ghosty cannot exit top of canvas)

## Wall / Pipe Model

- Wall pair = top pipe + bottom pipe with a fixed-height gap
- **Gap height**: 150 px (constant)
- **Gap Y position**: random each spawn, constrained so gap is fully within canvas bounds
- **Spawn interval**: every 300 px of horizontal scroll
- **Scroll**: all walls move left by `speed * dt` px each frame
- **Recycle**: wall pairs where `x + wallWidth < 0` are removed
- **Score trigger**: wall pair `x` crosses behind `ghosty.x` → +1 point (tracked per wall pair, fires once)

## Difficulty Progression

| Constant | Value |
|---|---|
| `BASE_SPEED` | 200 px/s |
| `SPEED_INCREMENT` | 20 px/s |
| `SCORE_MILESTONE` | Every 5 points |
| `MAX_SPEED` | 500 px/s |

Speed recalculated each frame: `speed = min(BASE_SPEED + floor(score/5) * SPEED_INCREMENT, MAX_SPEED)`

## Collision Detection (AABB)

Two rectangles collide when:
```
!(a.x + a.w < b.x || b.x + b.w < a.x || a.y + a.h < b.y || b.y + b.h < a.y)
```
Ghosty is checked against: top pipe rect, bottom pipe rect, ground boundary, ceiling boundary.

## Scoreboard Lazy Load

- Scoreboard data is NOT fetched on page load
- Fetch triggered only when `ScoreboardUI.show()` is called (user views start screen)
- Show loading indicator while fetching
- On success: render ranked list ascending by score
- On error: show friendly message, no internal details exposed

## Score Submission

- On game end: `POST /scores` with `{ username, score }`
- Non-blocking: game over screen shown regardless of API result
- On failure: log error client-side only, do not surface to user
- Personal high score on game over screen = max(current score, last known server value)
