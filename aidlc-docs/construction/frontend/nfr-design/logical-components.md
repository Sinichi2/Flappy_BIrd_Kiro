# Frontend - Logical Components

## Game Loop Controller
- Owns `requestAnimationFrame` handle
- Computes `dt` with 50ms cap
- Calls `update(dt)` then `render()` each frame
- Exposes `start()` and `stop()` to GameCanvas

## Asset Pre-load Gate
- Wraps all asset loads in a single `Promise.all`
- Disables Start button until resolved
- Shows error message if any asset fails to load

## Input Guard
- Single `keydown` listener on `document`
- Routes spacebar to `PhysicsEngine.flap()` only when `status === 'PLAYING'`

## Fetch Error Boundary
- Thin wrapper around `fetch` used by `ScoreApiClient`
- Catches network errors and non-2xx responses
- Returns `{ ok: false, error }` instead of throwing, so callers handle gracefully

## Score Overlay Renderer
- Draws current score text on canvas each frame (top-left corner)
- Uses canvas `fillText` — no DOM manipulation during gameplay
