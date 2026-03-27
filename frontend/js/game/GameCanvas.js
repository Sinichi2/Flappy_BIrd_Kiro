import { PhysicsEngine }      from './PhysicsEngine.js';
import { WallManager }        from './WallManager.js';
import { DifficultyController } from './DifficultyController.js';
import { checkCollision }     from './CollisionDetector.js';

const DT_CAP = 0.05; // max 50ms delta to prevent physics explosion on tab resume

export class GameCanvas {
  constructor(canvasEl, audioManager, sprite) {
    this._canvas  = canvasEl;
    this._ctx     = canvasEl.getContext('2d');
    this._audio   = audioManager;
    this._sprite  = sprite;
    this._W       = canvasEl.width;
    this._H       = canvasEl.height;

    this._physics    = new PhysicsEngine(this._H);
    this._walls      = new WallManager(this._W, this._H);
    this._difficulty = new DifficultyController();

    this._rafId    = null;
    this._lastTime = 0;
    this._score    = 0;
    this._status   = 'IDLE'; // IDLE | PLAYING | GAME_OVER
    this._username = '';

    this._onEnd = null; // callback(score)

    document.addEventListener('keydown', e => {
      if (e.code === 'Space' && this._status === 'PLAYING') {
        e.preventDefault();
        this._physics.flap();
        this._audio.playJump();
      }
    });
  }

  startGame(username, onEnd) {
    this._username = username;
    this._onEnd    = onEnd;
    this._score    = 0;
    this._status   = 'PLAYING';
    this._physics.reset();
    this._walls.reset();
    this._difficulty.reset();
    this._lastTime = 0;
    this._rafId = requestAnimationFrame(ts => this._loop(ts));
  }

  _loop(timestamp) {
    const dt = this._lastTime ? Math.min((timestamp - this._lastTime) / 1000, DT_CAP) : 0;
    this._lastTime = timestamp;

    this._physics.update(dt);
    this._walls.update(dt, this._difficulty.getSpeed());
    this._score += this._walls.checkPassed(this._physics.getBounds().x);
    this._difficulty.update(this._score);

    if (checkCollision(this._physics.getBounds(), this._walls.getWalls(), this._H)) {
      this._endGame();
      return;
    }

    this._render();
    this._rafId = requestAnimationFrame(ts => this._loop(ts));
  }

  _endGame() {
    this._status = 'GAME_OVER';
    cancelAnimationFrame(this._rafId);
    this._audio.playGameOver();
    if (this._onEnd) this._onEnd(this._score);
  }

  _render() {
    const ctx = this._ctx;
    ctx.clearRect(0, 0, this._W, this._H);

    // Background
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, this._W, this._H);

    // Walls
    ctx.fillStyle = '#4caf50';
    for (const { top, bottom } of this._walls.getWalls()) {
      ctx.fillRect(top.x, top.y, top.w, top.h);
      ctx.fillRect(bottom.x, bottom.y, bottom.w, bottom.h);
    }

    // Ghosty sprite
    const g = this._physics.getBounds();
    ctx.drawImage(this._sprite, g.x, g.y, g.w, g.h);

    // Score overlay
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 28px Segoe UI, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Score: ${this._score}`, 16, 36);
  }
}
