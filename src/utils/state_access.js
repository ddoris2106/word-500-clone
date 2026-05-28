// Functions to access the state

import { useRecoilState } from "recoil";
import { currentGuessState, validGuess } from "../state/recoil_state";

export function useStateAccess() {
	const [currentGuess, setCurrentGuess] = useRecoilState(currentGuessState);
	const [isValidGuessState, setIsValidGuess] = useRecoilState(validGuess);
	// const [currentGuessHistory, setCurrentGuessHistory] = useRecoilState(guessHistory);

	const isValidGuess = () => {
		// Check if guess is 5 letters long
		if (currentGuess.length === 5) {
			console.log("Guess contains 5 letters");

			// Check if guess has underscore
			if (currentGuess.includes("_")) {
				console.log("Includes Underscore, guess not submitted");

				// Do not color
				setIsValidGuess(false);
			} else {
				setIsValidGuess(true);
			}
		} else {
			console.log("Guess not complete");
		}
	};

	// Add a letter to the current guess
	const addToCurrentGuess = (currentKey) => {
		console.log(`OLD GUESS: ${currentGuess}`);

		// Check if guess curerntly has 5 letters
		if (currentGuess.length === 5) {
			console.log("Guess already contains 5 letters");
			return;
		}
		// Add key to current Guess
		else {
			let newGuess = currentGuess + currentKey;
			setCurrentGuess(newGuess);
			console.log("Added key to guess");

			console.log(newGuess);
		}

		// check for is valid guess
		isValidGuess();

		return "200";
	};

	// Remove the last letter from the current guess
	const removeFromCurrentGuess = () => {
		if (currentGuess.length !== 0) {
			console.log(`OLD GUESS: ${currentGuess}`);
			let backspacedGuess = currentGuess.slice(0, -1);
			setCurrentGuess(backspacedGuess);

			console.log(backspacedGuess);
		}
	};

	const isValidSubmission = () => {
		// Check if it is a valid guess
		if (isValidGuessState === false) {
			console.log("Not a valid guess");
			return;
		} else {
			// Check if word is in word list
			// if in word list, add to guess History
		}
	};

	return {
		addToCurrentGuess,
		removeFromCurrentGuess,
		isValidSubmission,
	};
}
