# Backend - Business Logic Model

## Score Submission Flow

```
POST /scores  { username: string, score: number }
  1. Validate: username non-empty, max 32 chars, alphanumeric+underscore
               score is integer >= 0
  2. ScoreService.upsertScore(username, score)
       SELECT current score for username
       IF no row exists: INSERT (username, score)
       IF new score > existing score: UPDATE score
       IF new score <= existing score: no-op
  3. Return 200 OK
```

## Scoreboard Retrieval Flow

```
GET /scores
  1. ScoreService.getScoreboard()
       SELECT username, score FROM players ORDER BY score ASC
  2. Return 200 OK  [ { username, score }, ... ]
```

## Upsert Rule

Only the player's personal best is stored. A new score only replaces the existing record if it is strictly greater. This is implemented as:

```sql
INSERT INTO players (username, score)
VALUES (?, ?)
ON DUPLICATE KEY UPDATE score = IF(VALUES(score) > score, VALUES(score), score)
```

## Database Schema

```sql
CREATE DATABASE IF NOT EXISTS flappy_kiro;

USE flappy_kiro;

CREATE TABLE IF NOT EXISTS players (
  username VARCHAR(32) NOT NULL,
  score    INT         NOT NULL DEFAULT 0,
  PRIMARY KEY (username)
);
```

## Error Handling Flow

```
Any unhandled error in route handler
  --> Express next(err)
  --> Global ErrorHandler middleware
      --> logger.error(message, err)   -- full details logged server-side
      --> res.status(500).json({ error: 'Internal server error' })  -- generic to client
```
