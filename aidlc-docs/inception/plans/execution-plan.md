# Flappy Kiro - Execution Plan

## Detailed Analysis Summary

### Change Impact Assessment
- **User-facing changes**: Yes — new game UI, start screen, scoreboard, game over screen
- **Structural changes**: Yes — new project with two distinct components (frontend game + backend API)
- **Data model changes**: Yes — MySQL schema for player scores
- **API changes**: Yes — new REST API for score submission and scoreboard retrieval
- **NFR impact**: Yes — security baseline enabled, performance (60 FPS), input validation

### Risk Assessment
- **Risk Level**: Medium
- **Rollback Complexity**: Easy (greenfield, no existing code to break)
- **Testing Complexity**: Moderate (game loop logic + API + DB integration)

---

## Workflow Visualization

```
INCEPTION PHASE
  [x] Workspace Detection        - COMPLETED
  [x] Reverse Engineering        - SKIPPED (Greenfield)
  [x] Requirements Analysis      - COMPLETED
  [ ] User Stories               - SKIPPED (see rationale)
  [ ] Workflow Planning          - IN PROGRESS
  [ ] Application Design         - EXECUTE
  [ ] Units Generation           - EXECUTE

CONSTRUCTION PHASE (per unit)
  Unit 1: Frontend Game
    [ ] Functional Design        - EXECUTE
    [ ] NFR Requirements         - EXECUTE
    [ ] NFR Design               - EXECUTE
    [ ] Infrastructure Design    - SKIPPED (local only, no cloud infra)
    [ ] Code Generation          - EXECUTE

  Unit 2: Backend API + Database
    [ ] Functional Design        - EXECUTE
    [ ] NFR Requirements         - EXECUTE
    [ ] NFR Design               - EXECUTE
    [ ] Infrastructure Design    - SKIPPED (local only, no cloud infra)
    [ ] Code Generation          - EXECUTE

  [ ] Build and Test             - EXECUTE

OPERATIONS PHASE
  [ ] Operations                 - PLACEHOLDER
```

---

## Phases to Execute

### INCEPTION PHASE

- [x] Workspace Detection — COMPLETED
- [x] Reverse Engineering — SKIPPED (Greenfield project, no existing code)
- [x] Requirements Analysis — COMPLETED
- [ ] User Stories — **SKIPPED**
  - **Rationale**: Single-player arcade game with one user type and clear, well-defined requirements. No multi-persona complexity, no cross-team collaboration needed. Requirements are unambiguous and directly map to implementation.
- [ ] Workflow Planning — IN PROGRESS
- [ ] Application Design — **EXECUTE**
  - **Rationale**: Two new components (frontend game engine + backend API) with distinct responsibilities and interfaces. Component boundaries, method signatures, and service layer need definition before code generation.
- [ ] Units Generation — **EXECUTE**
  - **Rationale**: Two independently developable units exist (Frontend Game and Backend API + DB). Decomposing into units enables focused design and code generation per unit.

### CONSTRUCTION PHASE

**Unit 1: Frontend Game (HTML5 Canvas + JavaScript)**
- [ ] Functional Design — **EXECUTE**
  - **Rationale**: Game loop, physics (gravity/flap), collision detection, scoring, difficulty progression, and asset loading are non-trivial business logic requiring detailed design.
- [ ] NFR Requirements — **EXECUTE**
  - **Rationale**: 60 FPS performance, security headers (SECURITY-04), input validation (SECURITY-05), error handling (SECURITY-15) all need explicit NFR specification.
- [ ] NFR Design — **EXECUTE**
  - **Rationale**: NFR patterns (security headers middleware, error boundaries, performance optimisation) need to be incorporated into the design.
- [ ] Infrastructure Design — **SKIPPED**
  - **Rationale**: Local static file serving only. No cloud infrastructure, no deployment architecture needed.
- [ ] Code Generation — **EXECUTE**

**Unit 2: Backend API + Database (Node.js + MySQL)**
- [ ] Functional Design — **EXECUTE**
  - **Rationale**: REST API endpoints, MySQL schema, upsert logic, lazy loading pattern, and score ranking logic need detailed design.
- [ ] NFR Requirements — **EXECUTE**
  - **Rationale**: Input validation (SECURITY-05), structured logging (SECURITY-03), error handling (SECURITY-15), rate limiting (SECURITY-11), dependency pinning (SECURITY-10) all apply.
- [ ] NFR Design — **EXECUTE**
  - **Rationale**: Logging framework, validation middleware, global error handler, and rate limiter patterns need to be incorporated.
- [ ] Infrastructure Design — **SKIPPED**
  - **Rationale**: Local MySQL + local Node.js server. No cloud infrastructure needed.
- [ ] Code Generation — **EXECUTE**

**After all units:**
- [ ] Build and Test — **EXECUTE**

### OPERATIONS PHASE
- [ ] Operations — PLACEHOLDER

---

## Unit Summary

| Unit | Description | Tech Stack |
|---|---|---|
| Unit 1: Frontend Game | HTML5 Canvas game engine, Ghosty sprite, game loop, scoring, difficulty | HTML5, CSS3, JavaScript (Vanilla) |
| Unit 2: Backend API + DB | REST API for scores, MySQL schema, lazy loading, scoreboard | Node.js (Express), MySQL |

---

## Success Criteria
- **Primary Goal**: Playable Flappy Kiro game in browser with persistent competitive scoreboard
- **Key Deliverables**:
  - Playable game at 60 FPS with all mechanics (flap, gravity, walls, scoring, difficulty)
  - Start screen with username prompt and lazy-loaded scoreboard
  - Game Over screen with score + personal high score
  - Backend REST API with MySQL persistence
  - Security baseline compliance (SECURITY-03, 04, 05, 09, 10, 11, 15)
- **Quality Gates**: All SECURITY rules verified at each applicable stage
