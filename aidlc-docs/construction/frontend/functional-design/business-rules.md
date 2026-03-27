# Frontend - Business Rules

## Physics Rules

- **BR-F01**: Gravity is applied every frame: `velocity += GRAVITY * dt` where `GRAVITY = 3750 px/s²`
- **BR-F02**: Fall speed is capped at `MAX_FALL_SPEED = 900 px/s` (terminal velocity)
- **BR-F03**: Flap sets velocity to `-FLAP_STRENGTH = -600 px/s` (upward); one flap per keydown event
- **BR-F04**: Ghosty collides with ground when `y + ghostyHeight >= CANVAS_HEIGHT`
- **BR-F05**: Ghosty collides with ceiling when `y <= 0`
- **BR-F06**: From vertical midpoint (y=300), Ghosty reaches ground in ~0.4s without input

## Wall Rules

- **BR-F07**: Gap height is fixed at 150 px for all wall pairs
- **BR-F08**: Gap Y position is randomised each spawn; gap must be fully visible (not clipped by canvas edges)
- **BR-F09**: New wall pair spawns every 300 px of horizontal scroll
- **BR-F10**: Wall pairs are recycled (removed) when fully off the left edge

## Scoring Rules

- **BR-F11**: +1 point awarded when Ghosty's X position passes a wall pair's X position (fires once per pair)
- **BR-F12**: Score resets to 0 on each new game session

## Difficulty Rules

- **BR-F13**: Scroll speed starts at `BASE_SPEED = 200 px/s`
- **BR-F14**: Speed increases by `20 px/s` for every 5 points scored
- **BR-F15**: Speed is capped at `MAX_SPEED = 500 px/s`

## Game State Rules

- **BR-F16**: Game cannot start without a non-empty username
- **BR-F17**: Any collision (wall, ground, ceiling) immediately ends the game
- **BR-F18**: Score is submitted to backend on game end; failure is silent to the user
- **BR-F19**: Personal high score shown on game over screen is the maximum of current score and last known server value

## Scoreboard Rules

- **BR-F20**: Scoreboard is only fetched from the backend when the user views the start screen (lazy load)
- **BR-F21**: Scores are displayed in ascending order (lowest first, highest last)
- **BR-F22**: Scoreboard errors are shown as a friendly message; no internal details exposed

## Input Rules

- **BR-F23**: Only the spacebar triggers a flap; no other keys or mouse input affect gameplay
- **BR-F24**: Input is ignored when the game is not in the PLAYING state
