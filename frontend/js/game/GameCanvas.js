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
    this._status   = 'IDLE'; // IDLE | COUNTDOWN | PLAYING | PAUSED | GAME_OVER
    this._username = '';
    this._countdown = 0;
    this._countdownInterval = null;

    this._onEnd = null; // callback(score)

    // Background elements
    this._stars = this._generateStars(100);
    this._clouds = this._generateClouds(5);
    this._bgGhosts = this._generateBackgroundGhosts(8);
    this._bgOffset = 0;

    document.addEventListener('keydown', e => {
      if (e.code === 'Space' && this._status === 'PLAYING') {
        e.preventDefault();
        this._physics.flap();
        this._audio.playJump();
      }
      if (e.code === 'Escape') {
        e.preventDefault();
        if (this._status === 'PLAYING') {
          this._pauseGame();
        } else if (this._status === 'PAUSED') {
          this._resumeGame();
        }
      }
    });
  }

  _generateStars(count) {
    const stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * this._W,
        y: Math.random() * this._H,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.01
      });
    }
    return stars;
  }

  _generateClouds(count) {
    const clouds = [];
    for (let i = 0; i < count; i++) {
      clouds.push({
        x: Math.random() * this._W,
        y: Math.random() * (this._H * 0.4),
        width: Math.random() * 80 + 60,
        height: Math.random() * 30 + 20,
        speed: Math.random() * 10 + 5
      });
    }
    return clouds;
  }

  _generateBackgroundGhosts(count) {
    const ghosts = [];
    for (let i = 0; i < count; i++) {
      ghosts.push({
        x: Math.random() * this._W,
        y: Math.random() * this._H,
        size: Math.random() * 20 + 15,
        speedX: Math.random() * 20 + 10,
        speedY: (Math.random() - 0.5) * 30,
        opacity: Math.random() * 0.1 + 0.05
      });
    }
    return ghosts;
  }

  startGame(username, onEnd) {
    this._username = username;
    this._onEnd    = onEnd;
    this._score    = 0;
    this._status   = 'COUNTDOWN';
    this._countdown = 3;
    this._physics.reset();
    this._walls.reset();
    this._difficulty.reset();
    this._lastTime = 0;
    this._startCountdown();
  }

  _startCountdown() {
    this._render();
    
    const countdownInterval = setInterval(() => {
      this._countdown--;
      this._render();
      
      if (this._countdown === 0) {
        clearInterval(countdownInterval);
        this._status = 'PLAYING';
        this._lastTime = 0;
        this._rafId = requestAnimationFrame(ts => this._loop(ts));
      }
    }, 1000);
  }

  _pauseGame() {
    this._status = 'PAUSED';
    if (this._rafId) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    this._render();
  }

  _resumeGame() {
    this._status = 'PLAYING';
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

    // Background - midnight gradient
    const bgGradient = ctx.createLinearGradient(0, 0, 0, this._H);
    bgGradient.addColorStop(0, '#0a0e27');
    bgGradient.addColorStop(0.5, '#1a1a2e');
    bgGradient.addColorStop(1, '#16213e');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, this._W, this._H);

    // Twinkling stars
    for (const star of this._stars) {
      star.opacity += star.twinkleSpeed;
      if (star.opacity > 0.8 || star.opacity < 0.2) {
        star.twinkleSpeed *= -1;
      }
      ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Moving clouds
    for (const cloud of this._clouds) {
      cloud.x -= cloud.speed * 0.016;
      if (cloud.x + cloud.width < 0) {
        cloud.x = this._W;
        cloud.y = Math.random() * (this._H * 0.4);
      }
      
      ctx.fillStyle = 'rgba(30, 40, 60, 0.3)';
      ctx.beginPath();
      ctx.ellipse(cloud.x, cloud.y, cloud.width / 2, cloud.height / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cloud.x + cloud.width * 0.3, cloud.y - cloud.height * 0.2, cloud.width / 3, cloud.height / 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cloud.x - cloud.width * 0.2, cloud.y + cloud.height * 0.1, cloud.width / 3.5, cloud.height / 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Background floating ghosts
    for (const ghost of this._bgGhosts) {
      ghost.x -= ghost.speedX * 0.016;
      ghost.y += ghost.speedY * 0.016;
      
      if (ghost.x + ghost.size < 0) {
        ghost.x = this._W;
        ghost.y = Math.random() * this._H;
      }
      if (ghost.y < 0 || ghost.y > this._H) {
        ghost.speedY *= -1;
      }
      
      this._drawBackgroundGhost(ctx, ghost.x, ghost.y, ghost.size, ghost.opacity);
    }

    // Walls with improved styling
    for (const { top, bottom } of this._walls.getWalls()) {
      this._drawPipe(ctx, top);
      this._drawPipe(ctx, bottom);
    }

    // Ghosty sprite
    const g = this._physics.getBounds();
    ctx.drawImage(this._sprite, g.x, g.y, g.w, g.h);

    // Score overlay
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 28px Segoe UI, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Score: ${this._score}`, 16, 36);

    // Countdown overlay
    if (this._status === 'COUNTDOWN') {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(0, 0, this._W, this._H);
      
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 120px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      const text = this._countdown > 0 ? this._countdown.toString() : 'GO!';
      ctx.fillText(text, this._W / 2, this._H / 2);
      
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }

    // Paused overlay
    if (this._status === 'PAUSED') {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(0, 0, this._W, this._H);
      
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 48px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('PAUSED', this._W / 2, this._H / 2 - 30);
      
      ctx.font = '24px Segoe UI, sans-serif';
      ctx.fillText('Press ESC to resume', this._W / 2, this._H / 2 + 30);
      
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }
  }

  _drawBackgroundGhost(ctx, x, y, size, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    
    // Ghost body
    ctx.fillStyle = '#888';
    ctx.beginPath();
    ctx.arc(x, y, size / 2, Math.PI, 0, false);
    ctx.lineTo(x + size / 2, y + size * 0.7);
    ctx.lineTo(x + size * 0.35, y + size * 0.5);
    ctx.lineTo(x + size * 0.15, y + size * 0.7);
    ctx.lineTo(x, y + size * 0.5);
    ctx.lineTo(x - size * 0.15, y + size * 0.7);
    ctx.lineTo(x - size * 0.35, y + size * 0.5);
    ctx.lineTo(x - size / 2, y + size * 0.7);
    ctx.closePath();
    ctx.fill();
    
    // Eyes
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.arc(x - size * 0.15, y - size * 0.05, size * 0.1, 0, Math.PI * 2);
    ctx.arc(x + size * 0.15, y - size * 0.05, size * 0.1, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
  }

  _drawPipe(ctx, pipe) {
    const { x, y, w, h } = pipe;
    
    // Main pipe body with gradient
    const gradient = ctx.createLinearGradient(x, 0, x + w, 0);
    gradient.addColorStop(0, '#2d5016');
    gradient.addColorStop(0.5, '#4caf50');
    gradient.addColorStop(1, '#2d5016');
    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, w, h);
    
    // Highlight on left edge
    ctx.fillStyle = 'rgba(139, 195, 74, 0.4)';
    ctx.fillRect(x, y, 4, h);
    
    // Shadow on right edge
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fillRect(x + w - 4, y, 4, h);
    
    // Border
    ctx.strokeStyle = '#1b5e20';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    
    // Pipe cap (top/bottom rim)
    const capHeight = 30;
    const capWidth = w + 8;
    const capX = x - 4;
    let capY;
    
    if (y === 0) {
      // Top pipe - cap at bottom
      capY = h - capHeight;
    } else {
      // Bottom pipe - cap at top
      capY = y;
    }
    
    // Cap gradient
    const capGradient = ctx.createLinearGradient(capX, 0, capX + capWidth, 0);
    capGradient.addColorStop(0, '#2d5016');
    capGradient.addColorStop(0.5, '#66bb6a');
    capGradient.addColorStop(1, '#2d5016');
    ctx.fillStyle = capGradient;
    ctx.fillRect(capX, capY, capWidth, capHeight);
    
    // Cap highlight
    ctx.fillStyle = 'rgba(139, 195, 74, 0.5)';
    ctx.fillRect(capX, capY, 4, capHeight);
    
    // Cap shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fillRect(capX + capWidth - 4, capY, 4, capHeight);
    
    // Cap border
    ctx.strokeStyle = '#1b5e20';
    ctx.lineWidth = 2;
    ctx.strokeRect(capX, capY, capWidth, capHeight);
  }
}
