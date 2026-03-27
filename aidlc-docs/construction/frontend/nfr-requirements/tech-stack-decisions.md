# Frontend - Tech Stack Decisions

| Concern | Decision | Rationale |
|---|---|---|
| Language | Vanilla JavaScript (ES6+) | No build step needed; runs directly in browser |
| Rendering | HTML5 Canvas 2D API | Standard for 2D arcade games; no framework overhead |
| Game loop | `requestAnimationFrame` | Browser-native 60 FPS loop with automatic throttling |
| HTTP client | `fetch` API | Built-in; no dependency needed for simple REST calls |
| Audio | `HTMLAudioElement` | Native browser audio; no library needed |
| Styling | Plain CSS3 | Simple UI screens; no framework needed |
| Module system | ES Modules (`type="module"`) | Native browser support; clean imports without bundler |
| Dependencies | None | Zero external dependencies for frontend |
