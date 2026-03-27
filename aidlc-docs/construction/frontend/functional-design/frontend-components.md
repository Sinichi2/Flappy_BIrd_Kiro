# Frontend - UI Components

## Screen Structure

```
index.html
  #start-screen
    .title           "Flappy Kiro"
    #username-input  text input
    #start-btn       "Start" button
    #scoreboard      lazy-loaded score list
  #game-screen
    #game-canvas     HTML5 Canvas (800x600)
    #score-overlay   current score (top-left)
  #game-over-screen
    .title           "Game Over"
    #final-score     "Score: X"
    #high-score      "Best: Y"
    #restart-btn     "Restart" button
```

## Component Interactions

### Start Screen
- On load: show `#start-screen`, hide others
- On `#start-btn` click:
  - Validate `#username-input` is non-empty (BR-F16)
  - Call `GameService.startGame(username)`
  - Switch to `#game-screen`
- Scoreboard: `ScoreboardUI.show()` called when start screen becomes visible

### Game Screen
- `#game-canvas` is the rendering target for all game drawing
- `#score-overlay` updated each frame with current score
- Spacebar `keydown` → `PhysicsEngine.flap()` (only when `status === PLAYING`)

### Game Over Screen
- Shown by `ScreenManager.showGameOver(score, highScore)`
- Displays current session score and personal best
- `#restart-btn` click → `ScreenManager.showStart()` (username pre-filled)

## State-to-Screen Mapping

| GameState.status | Visible Screen |
|---|---|
| `IDLE` | `#start-screen` |
| `PLAYING` | `#game-screen` |
| `GAME_OVER` | `#game-over-screen` |

## Scoreboard Component

- Container: `#scoreboard` inside `#start-screen`
- Initial state: empty / hidden
- On `show()`: display loading indicator, fetch `GET /scores`, render list
- Render: ordered `<ol>` with `<li>username — score</li>` entries (ascending)
- Error state: show `"Could not load scores"` message

## Input Validation (UI Layer)

| Field | Rule | Error Behaviour |
|---|---|---|
| `#username-input` | Non-empty, max 32 chars | Disable Start button; show inline hint |
