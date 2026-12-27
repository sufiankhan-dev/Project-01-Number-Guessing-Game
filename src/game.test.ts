import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  checkGuess,
  generateSecretNumber,
  isValidGuess,
  MAX_NUMBER,
  MIN_NUMBER,
} from "./game.js";

describe("generateSecretNumber", () => {
  it("stays within the 1..10 range for edge random values", () => {
    assert.equal(generateSecretNumber(MIN_NUMBER, MAX_NUMBER, () => 0), 1);
    assert.equal(generateSecretNumber(MIN_NUMBER, MAX_NUMBER, () => 0.999999), 10);
  });

  it("never returns 0 (the old off-by-one bug)", () => {
    for (let i = 0; i < 1000; i++) {
      const value = generateSecretNumber();
      assert.ok(Number.isInteger(value));
      assert.ok(value >= MIN_NUMBER && value <= MAX_NUMBER, `out of range: ${value}`);
    }
  });

  it("rejects an invalid range", () => {
    assert.throws(() => generateSecretNumber(10, 1), RangeError);
    assert.throws(() => generateSecretNumber(1.5, 10), RangeError);
  });
});

describe("isValidGuess", () => {
  it("accepts whole numbers inside the range", () => {
    assert.equal(isValidGuess(1), true);
    assert.equal(isValidGuess(10), true);
    assert.equal(isValidGuess(5), true);
  });

  it("rejects out-of-range, fractional and NaN input", () => {
    assert.equal(isValidGuess(0), false);
    assert.equal(isValidGuess(11), false);
    assert.equal(isValidGuess(4.5), false);
    assert.equal(isValidGuess(Number.NaN), false);
  });
});

describe("checkGuess", () => {
  it("detects a correct guess", () => {
    assert.equal(checkGuess(7, 7), "correct");
  });

  it("gives higher/lower hints", () => {
    assert.equal(checkGuess(3, 7), "too-low");
    assert.equal(checkGuess(9, 7), "too-high");
  });
});
