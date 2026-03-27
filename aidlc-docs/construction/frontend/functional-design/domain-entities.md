# Frontend - Domain Entities

## Ghosty (player character)

| Field | Type | Description |
|---|---|---|
| `x` | number | Fixed horizontal position (px) |
| `y` | number | Current vertical position (px, top of sprite) |
| `velocity` | number | Current vertical velocity (px/s, positive = downward) |
| `width` | number | Sprite width (px) |
| `height` | number | Sprite height (px) |

## WallPair

| Field | Type | Description |
|---|---|---|
| `x` | number | Current horizontal position (px, left edge of pipes) |
| `gapY` | number | Y position of the top of the gap (px) |
| `gapHeight` | number | Height of the gap (fixed: 150 px) |
| `width` | number | Pipe width (px) |
| `passed` | boolean | Whether Ghosty has already passed this pair (prevents double-scoring) |

Derived bounding boxes:
- Top pipe: `{ x, y: 0, w: width, h: gapY }`
- Bottom pipe: `{ x, y: gapY + gapHeight, w: width, h: canvasHeight - (gapY + gapHeight) }`

## GameState

| Field | Type | Description |
|---|---|---|
| `status` | enum | `IDLE` / `PLAYING` / `GAME_OVER` |
| `score` | number | Current session score |
| `username` | string | Active player's username |
| `speed` | number | Current wall scroll speed (px/s) |

## ScoreEntry (scoreboard)

| Field | Type | Description |
|---|---|---|
| `username` | string | Player's username |
| `score` | number | Player's highest recorded score |

## Assets

| Field | Type | Description |
|---|---|---|
| `sprite` | HTMLImageElement | Loaded ghosty.png |
| `jumpSound` | HTMLAudioElement | Loaded jump.wav |
| `gameOverSound` | HTMLAudioElement | Loaded game_over.wav |

## Rect (utility — used for AABB collision)

| Field | Type | Description |
|---|---|---|
| `x` | number | Left edge (px) |
| `y` | number | Top edge (px) |
| `w` | number | Width (px) |
| `h` | number | Height (px) |
