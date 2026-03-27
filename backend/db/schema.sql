CREATE DATABASE IF NOT EXISTS flappy_kiro;

USE flappy_kiro;

CREATE TABLE IF NOT EXISTS players (
  username VARCHAR(32)  NOT NULL,
  score    INT          NOT NULL DEFAULT 0,
  PRIMARY KEY (username)
);
