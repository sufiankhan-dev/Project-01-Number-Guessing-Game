# Project-01-Number-Guessing-Game

A command-line number guessing game built with TypeScript and [Inquirer](https://github.com/SBoudrias/Inquirer.js).

## How to play

1. The computer picks a secret number between **1 and 10**.
2. You get **5 attempts** to guess it.
3. After each wrong guess you're told whether the number is higher or lower.
4. Guess it in time to win — otherwise the secret number is revealed.

## Features

- Correct 1–10 range (the secret number can no longer be `0`)
- Input validation: only whole numbers from 1 to 10 are accepted
- "Too high / Too low" hints after every guess
- Attempt counter and a win message showing how many tries it took
- "Play again?" prompt to start a new round without restarting
- Unit tests for the game logic

## Getting started

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Build the TypeScript source
npm run build

# 3. Play
npm start
```

Or build and run in one step:

```bash
npm run dev
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run build` | Compiles `src/*.ts` into `dist/` |
| `npm start` | Runs the compiled game (`dist/index.js`) |
| `npm run dev` | Builds and runs the game |
| `npm test` | Builds and runs the unit tests |

## Example

```text
Welcome to the Number Guessing Game!

I'm thinking of a number between 1 and 10. You have 5 attempts.

? Attempt 1/5 — Guess a number between 1 and 10: 5
Too low! Try a higher number.
? Attempt 2/5 — Guess a number between 1 and 10: 8

Congratulations, 8 is correct! You won in 2 attempts.

? Play again? (Y/n)
```

## Project structure

```text
src/game.ts       Pure game logic (range, validation, guess checking)
src/game.test.ts  Unit tests using Node's built-in test runner
src/index.ts      Command-line interface
```
