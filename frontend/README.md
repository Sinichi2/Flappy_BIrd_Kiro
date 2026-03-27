# Flappy Kiro — Frontend

Browser-based arcade game built with vanilla JavaScript and HTML5 Canvas. No build step required.

## Prerequisites

- A modern browser (Chrome, Firefox, Edge, Safari)
- Backend API running on `http://localhost:3001` (see `../backend/README.md`)
- A way to serve static files (see options below)

## Serving the Frontend

**Option A — Python (recommended, no install needed):**
```bash
cd frontend
python3 -m http.server 8080
```
Then open: [http://localhost:8080](http://localhost:8080)

**Option B — Node.js:**
```bash
npx serve frontend -p 8080
```

**Option C — Open directly in browser:**
Open `frontend/index.html` as a `file://` URL. CORS is configured to allow this.

## How to Play

1. Enter your username on the start screen
2. Click **Start**
3. Press **Spacebar** to make Ghosty flap and avoid the walls
4. Each wall pair you pass scores 1 point
5. Speed increases every 5 points
6. Hitting a wall or the ground ends the game
7. Your best score is saved to the scoreboard automatically

## Project Structure

```
frontend/
├── index.html              # Main HTML — all three screens
├── css/
│   └── style.css           # UI styles
└── js/
    ├── main.js             # Entry point / game bootstrap
    ├── game/
    │   ├── GameCanvas.js       # Game loop and rendering
    │   ├── PhysicsEngine.js    # Gravity and flap physics
    │   ├── WallManager.js      # Wall spawning and scrolling
    │   ├── DifficultyController.js  # Speed progression
    │   └── CollisionDetector.js     # AABB collision detection
    ├── ui/
    │   ├── ScreenManager.js    # Screen switching and username input
    │   └── ScoreboardUI.js     # Lazy-loaded scoreboard
    └── assets/
        ├── AssetLoader.js      # Loads sprite and audio files
        └── AudioManager.js     # Sound effect playback
```

## Configuration

The backend API URL is set in `js/api/ScoreApiClient.js`:
```js
const API_BASE = 'http://localhost:3001';
```
Change this if your backend runs on a different host or port.
