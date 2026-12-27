export const MIN_NUMBER = 1;
export const MAX_NUMBER = 10;
export const MAX_ATTEMPTS = 5;

export type GuessFeedback = "correct" | "too-low" | "too-high";

/**
 * Returns a random integer between `min` and `max` (both inclusive).
 */
export function generateSecretNumber(
  min: number = MIN_NUMBER,
  max: number = MAX_NUMBER,
  random: () => number = Math.random,
): number {
  if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
    throw new RangeError(`Invalid range: ${min}..${max}`);
  }
  return Math.floor(random() * (max - min + 1)) + min;
}

/**
 * A guess is valid only when it is a whole number inside the game's range.
 */
export function isValidGuess(guess: number): boolean {
  return Number.isInteger(guess) && guess >= MIN_NUMBER && guess <= MAX_NUMBER;
}

export function checkGuess(guess: number, secret: number): GuessFeedback {
  if (guess === secret) {
    return "correct";
  }
  return guess < secret ? "too-low" : "too-high";
}
