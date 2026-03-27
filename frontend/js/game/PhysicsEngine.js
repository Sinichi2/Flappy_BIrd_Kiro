// Physics constants — tuned so Ghosty falls from midpoint (y=300) to ground in ~0.4s
// Derived: g = 2 * 300 / 0.4² = 3750 px/s²
const GRAVITY = 3750;
const FLAP_STRENGTH = 700;   // upward velocity impulse (px/s)
const MAX_FALL_SPEED = 900;  // terminal velocity cap (px/s)

const GHOSTY_WIDTH = 48;
const GHOSTY_HEIGHT = 48;
const GHOSTY_X = 120;        // fixed horizontal position

export class PhysicsEngine {
  constructor(canvasHeight) {
    this._canvasHeight = canvasHeight;
    this.reset();
  }

  reset() {
    this._y = this._canvasHeight / 2 - GHOSTY_HEIGHT / 2;
    this._velocity = 0;
  }

  flap() {
    this._velocity = -FLAP_STRENGTH;
  }

  update(dt) {
    this._velocity = Math.min(this._velocity + GRAVITY * dt, MAX_FALL_SPEED);
    this._y += this._velocity * dt;
  }

  getBounds() {
    return { x: GHOSTY_X, y: this._y, w: GHOSTY_WIDTH, h: GHOSTY_HEIGHT };
  }
}
