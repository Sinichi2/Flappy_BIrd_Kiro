# Unit Test Instructions — Flappy Kiro

The frontend uses no build toolchain, so unit tests are written using the native browser test approach or a zero-config runner. The backend uses Node.js built-in `node:test` (available in Node.js v20+) to keep dependencies minimal.

---

## Backend Unit Tests

### Setup

```bash
cd backend
npm install
```

### Test Files to Create

Create the following test files (they are not auto-generated — add them when needed):

**`backend/tests/scoreService.test.js`** — tests the upsert rule:

```js
const { describe, it, mock } = require('node:test');
const assert = require('node:assert/strict');

// Mock repository
const mockRepo = { upsert: mock.fn(), findAllOrderedByScore: mock.fn() };
mock.module('../src/repositories/scoreRepository', { defaultExport: mockRepo });

const service = require('../src/services/scoreService');

describe('scoreService', () => {
  it('calls upsert with correct args', async () => {
    mockRepo.upsert.mock.resetCalls();
    await service.upsertScore('alice', 10);
    assert.equal(mockRepo.upsert.mock.calls.length, 1);
    assert.deepEqual(mockRepo.upsert.mock.calls[0].arguments, ['alice', 10]);
  });

  it('returns scoreboard from repository', async () => {
    mockRepo.findAllOrderedByScore.mock.mockImplementation(async () => [
      { username: 'alice', score: 5 },
      { username: 'bob', score: 10 },
    ]);
    const result = await service.getScoreboard();
    assert.equal(result.length, 2);
    assert.equal(result[0].username, 'alice');
  });
});
```

### Run Backend Unit Tests

```bash
cd backend
node --test tests/scoreService.test.js
```

Expected output: `2 passing`

---

## Frontend Unit Tests

The frontend game logic (PhysicsEngine, DifficultyController, CollisionDetector) is pure JavaScript with no DOM dependencies — it can be tested with Node.js directly.

**`frontend/tests/PhysicsEngine.test.mjs`**:

```js
import { strict as assert } from 'node:assert';
import { describe, it } from 'node:test';
import { PhysicsEngine } from '../js/game/PhysicsEngine.js';

describe('PhysicsEngine', () => {
  it('starts at vertical midpoint', () => {
    const p = new PhysicsEngine(600);
    const b = p.getBounds();
    assert.ok(b.y > 200 && b.y < 400, 'should start near midpoint');
  });

  it('flap sets upward velocity', () => {
    const p = new PhysicsEngine(600);
    p.flap();
    p.update(0.016);
    const after = p.getBounds();
    const start = new PhysicsEngine(600).getBounds();
    assert.ok(after.y < start.y, 'should move upward after flap');
  });

  it('falls under gravity', () => {
    const p = new PhysicsEngine(600);
    const before = p.getBounds().y;
    p.update(0.1);
    assert.ok(p.getBounds().y > before, 'should fall without flap');
  });
});
```

```bash
node --test frontend/tests/PhysicsEngine.test.mjs
```

**`frontend/tests/CollisionDetector.test.mjs`**:

```js
import { strict as assert } from 'node:assert';
import { describe, it } from 'node:test';
import { checkCollision } from '../js/game/CollisionDetector.js';

describe('checkCollision', () => {
  const ghosty = { x: 120, y: 200, w: 48, h: 48 };

  it('detects ground collision', () => {
    assert.ok(checkCollision({ x: 120, y: 560, w: 48, h: 48 }, [], 600));
  });

  it('detects ceiling collision', () => {
    assert.ok(checkCollision({ x: 120, y: -1, w: 48, h: 48 }, [], 600));
  });

  it('detects wall collision', () => {
    const walls = [{ top: { x: 100, y: 0, w: 60, h: 220 }, bottom: { x: 100, y: 370, w: 60, h: 230 } }];
    assert.ok(checkCollision({ x: 110, y: 200, w: 48, h: 48 }, walls, 600));
  });

  it('no collision in clear gap', () => {
    const walls = [{ top: { x: 300, y: 0, w: 60, h: 200 }, bottom: { x: 300, y: 350, w: 60, h: 250 } }];
    assert.ok(!checkCollision(ghosty, walls, 600));
  });
});
```

```bash
node --test frontend/tests/CollisionDetector.test.mjs
```

---

## Expected Results

| Test Suite | Tests | Expected |
|---|---|---|
| Backend: scoreService | 2 | 2 passing |
| Frontend: PhysicsEngine | 3 | 3 passing |
| Frontend: CollisionDetector | 4 | 4 passing |
