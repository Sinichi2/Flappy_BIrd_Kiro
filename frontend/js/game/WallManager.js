const WALL_WIDTH = 60;
const GAP_HEIGHT = 150;
const SPAWN_INTERVAL = 300; // px between wall pairs
const GAP_MARGIN = 60;      // min distance from canvas top/bottom

export class WallManager {
  constructor(canvasWidth, canvasHeight) {
    this._cw = canvasWidth;
    this._ch = canvasHeight;
    this.reset();
  }

  reset() {
    this._walls = [];
    this._nextSpawnX = this._cw + 100;
    this._scrolled = 0;
  }

  update(dt, speed) {
    const dx = speed * dt;
    this._scrolled += dx;

    for (const w of this._walls) w.x -= dx;

    // Spawn new wall pair when scroll distance threshold reached
    if (this._scrolled >= SPAWN_INTERVAL) {
      this._scrolled -= SPAWN_INTERVAL;
      this._spawn();
    }

    // Recycle off-screen walls
    this._walls = this._walls.filter(w => w.x + WALL_WIDTH > 0);
  }

  _spawn() {
    const maxGapY = this._ch - GAP_MARGIN - GAP_HEIGHT;
    const gapY = GAP_MARGIN + Math.random() * (maxGapY - GAP_MARGIN);
    this._walls.push({ x: this._cw, gapY, passed: false });
  }

  getWalls() {
    return this._walls.map(w => ({
      top:    { x: w.x, y: 0,                    w: WALL_WIDTH, h: w.gapY },
      bottom: { x: w.x, y: w.gapY + GAP_HEIGHT,  w: WALL_WIDTH, h: this._ch - (w.gapY + GAP_HEIGHT) },
    }));
  }

  // Returns number of walls passed this frame (for scoring)
  checkPassed(ghostyX) {
    let count = 0;
    for (const w of this._walls) {
      if (!w.passed && w.x + WALL_WIDTH < ghostyX) {
        w.passed = true;
        count++;
      }
    }
    return count;
  }
}
