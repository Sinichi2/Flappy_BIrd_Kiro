# Frontend - NFR Requirements

## Performance

| Requirement | Value | Rationale |
|---|---|---|
| Game loop frame rate | 60 FPS stable | Smooth gameplay; use `requestAnimationFrame` |
| Asset load time | < 2s on localhost | All assets are local files |
| Scoreboard render time | < 500ms after fetch | Local backend response |
| Input latency | < 1 frame (~16ms) | Spacebar response must feel immediate |

## Security (SECURITY-04, SECURITY-05, SECURITY-09, SECURITY-15)

| Rule | Requirement |
|---|---|
| SECURITY-04 | Backend must set `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Strict-Transport-Security` on all responses serving the frontend |
| SECURITY-05 | Username input: max 32 chars, non-empty, alphanumeric + underscore only; validated client-side before submission |
| SECURITY-09 | No internal error details exposed in UI; all error messages are generic and user-friendly |
| SECURITY-15 | All async operations (fetch calls) wrapped in try/catch; failures are handled gracefully without crashing the game loop |

## Usability

- Single-key control (spacebar only)
- Score visible at all times during gameplay
- Scoreboard readable at a glance (ranked list, clear labels)
- Username input focused automatically on start screen load
- Restart available immediately on game over screen

## Compatibility

- Modern evergreen browsers (Chrome, Firefox, Edge, Safari)
- No browser plugins or extensions required
- Runs from `localhost` or `file://` without a build step

## Reliability

- Game loop must not crash on asset load failure — show error and prevent game start
- Score submission failure must not block game over screen display
- Scoreboard fetch failure must show friendly error, not break the start screen
