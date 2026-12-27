import inquirer from "inquirer";
import {
  checkGuess,
  generateSecretNumber,
  isValidGuess,
  MAX_ATTEMPTS,
  MAX_NUMBER,
  MIN_NUMBER,
} from "./game.js";

type GuessAnswer = { userGuess: number };
type ReplayAnswer = { playAgain: boolean };

async function askForGuess(attempt: number): Promise<number> {
  const { userGuess } = await inquirer.prompt<GuessAnswer>([
    {
      type: "number",
      name: "userGuess",
      message: `Attempt ${attempt}/${MAX_ATTEMPTS} — Guess a number between ${MIN_NUMBER} and ${MAX_NUMBER}:`,
      validate: (value) =>
        isValidGuess(Number(value)) ||
        `Please enter a whole number between ${MIN_NUMBER} and ${MAX_NUMBER}.`,
    },
  ]);

  return userGuess;
}

async function playRound(): Promise<void> {
  const secretNumber = generateSecretNumber();

  console.log(
    `\nI'm thinking of a number between ${MIN_NUMBER} and ${MAX_NUMBER}. You have ${MAX_ATTEMPTS} attempts.\n`,
  );

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const userGuess = await askForGuess(attempt);
    const feedback = checkGuess(userGuess, secretNumber);

    if (feedback === "correct") {
      const tries = attempt === 1 ? "1 attempt" : `${attempt} attempts`;
      console.log(`\nCongratulations, ${userGuess} is correct! You won in ${tries}.\n`);
      return;
    }

    if (attempt === MAX_ATTEMPTS) {
      break;
    }

    console.log(feedback === "too-low" ? "Too low! Try a higher number." : "Too high! Try a lower number.");
  }

  console.log(`\nOut of attempts! The number was ${secretNumber}. Better luck next time!\n`);
}

async function main(): Promise<void> {
  console.log("Welcome to the Number Guessing Game!");

  do {
    await playRound();
    const { playAgain } = await inquirer.prompt<ReplayAnswer>([
      { type: "confirm", name: "playAgain", message: "Play again?", default: true },
    ]);
    if (!playAgain) {
      break;
    }
  } while (true);

  console.log("Thanks for playing!");
}

main().catch((error) => {
  console.error("Something went wrong:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
