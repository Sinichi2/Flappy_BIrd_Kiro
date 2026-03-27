# Flappy Kiro - Requirement Verification Questions

Please answer each question by filling in the letter choice after the `[Answer]:` tag.
If none of the options match, choose the last option (Other) and describe your preference.

---

## Question 1
What technology/platform should Flappy Kiro be built for?

A) Web browser (HTML5 Canvas / JavaScript)
B) Python (e.g., Pygame)
C) Mobile (React Native or similar)
D) Desktop (Electron or similar)
E) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 2
Should the game use the provided assets (ghosty.png sprite, jump.wav and game_over.wav audio files found in the assets/ folder)?

A) Yes — use all provided assets (ghosty.png, jump.wav, game_over.wav)
B) Yes — use the sprite only (ghosty.png), no audio
C) No — generate/use placeholder assets instead
D) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 3
What should happen when the game ends (collision with wall or ground)?

A) Show a "Game Over" screen with the final score and a restart option
B) Immediately restart the game
C) Show a "Game Over" screen with score, high score, and restart option
D) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 4
Should the game have a start screen before gameplay begins?

A) Yes — show a start/title screen with instructions before the game starts
B) No — start gameplay immediately on launch
C) Other (please describe after [Answer]: tag below)

[Answer]: C — Show a start screen with the game title and a Start button. Before the user presses Start, prompt them for a username. Include a scoreboard showing all players ranked from lowest to highest score, backed by a locally hosted MySQL relational database. Implement lazy loading when reading from the database.

---

## Question 5
Should the game difficulty increase over time (e.g., walls move faster as score increases)?

A) Yes — gradually increase speed as the score increases
B) No — keep constant speed throughout
C) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 6
Should security extension rules be enforced for this project?

A) Yes — enforce all SECURITY rules as blocking constraints (recommended for production-grade applications)
B) No — skip all SECURITY rules (suitable for PoCs, prototypes, and experimental projects)
C) Other (please describe after [Answer]: tag below)

[Answer]: A
