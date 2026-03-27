# Frontend - NFR Design Patterns

## Pattern 1: Fixed-Timestep Game Loop (Performance)

Use `requestAnimationFrame` with delta-time (`dt`) physics updates.
All movement and physics are multiplied by `dt` (seconds since last frame), making the game frame-rate independent.

```
let lastTime = 0;
function gameLoop(timestamp) {
  const dt = Math.min((timestamp - lastTime) / 1000, 0.05); // cap dt at 50ms
  lastTime = timestamp;
  update(dt);
  render();
  requestAnimationFrame(gameLoop);
}
```

The `dt` cap (50ms) prevents physics explosion if the tab is backgrounded and then foregrounded.

## Pattern 2: Object Pool — Wall Recycling (Performance)

Wall pairs are recycled rather than garbage-collected. Off-screen walls are reset and reused, avoiding GC pauses during gameplay.

## Pattern 3: Graceful Degradation — Error Boundaries (SECURITY-15 / Reliability)

All `fetch` calls are wrapped in `try/catch`. Failures are:
- Logged to `console.error` (client-side only, never shown to user)
- Handled with a user-friendly fallback (e.g. "Could not load scores")
- Non-blocking — game flow continues regardless

## Pattern 4: Input Guard (Reliability)

Spacebar handler checks `gameState.status === 'PLAYING'` before calling `flap()`. Prevents input bleed between screens.

## Pattern 5: Asset Pre-load Gate (Reliability)

Game start button is disabled until `AssetLoader.load()` resolves. If asset loading fails, an error message is shown and the game cannot be started.
