import {
	getCurrentGuess,
	getValidGuessState,
	setValidGuessState,
	addToCurrentGuess,
	removeFromCurrentGuess,
} from "state_access.js";

// Check if a guess is valid to submit
//  - 5 letters long
//  - does not include daashes

export const addLetter = (currentKey) => {
	// Check if guess curerntly has 5 letters
	let currentGuess = getCurrentGuess();

	if (currentGuess.length === 5) {
		console.log("Guess already contains 5 letters");
		return;
	}
	// Call function to Add key to current Guess state
	else {
		addToCurrentGuess(currentKey);
	}
};

export const removeLetter = () => {
	// Remove the last letter from the current guess
	removeFromCurrentGuess();
};

export const isValidGuess = () => {
	let currentGuess = getCurrentGuess();

	// Check if guess is 5 letters long
	if (currentGuess.length === 5) {
		console.log("Guess contains 5 letters");

		// Check if guess has underscore
		// Check if word is in word list**
		if (currentGuess.includes("_")) {
			console.log("Includes Underscore, guess not submitted");

			// Do not color
			setValidGuessState(false);
		} else {
			setValidGuessState(true);
		}
	} else {
		console.log("Guess not complete");
		setValidGuessState(true);
	}
};

export const isValidSubmission = () => {
	let isValidGuessState = getValidGuessState();

	// Check if it is a valid guess
	if (isValidGuessState === false) {
		console.log("Not a valid guess");

		// Color tiles red
		return;
	} else {
		// Check if word is in word list
		// if in word list, add to guess History
	}
};
