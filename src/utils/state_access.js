// Functions to access the state

import { useRecoilState } from "recoil";
import { currentGuessState, validGuess } from "../state/recoil_state";

export function useStateAccess() {
	const [currentGuess, setCurrentGuess] = useRecoilState(currentGuessState);
	const [isValidGuessState, setIsValidGuess] = useRecoilState(validGuess);
	// const [currentGuessHistory, setCurrentGuessHistory] = useRecoilState(guessHistory);

	const getCurrentGuess = () => {
		return currentGuess;
	};

	const getValidGuessState = () => {
		return isValidGuessState;
	};

	const setValidGuessState = (validGuessState) => {
		setIsValidGuess(validGuessState);
	};

	// Add a letter to the current guess
	const addToCurrentGuess = (currentKey) => {
		console.log(`OLD GUESS: ${currentGuess}`);

		// Add key to current Guess state
		let newGuess = currentGuess + currentKey;
		setCurrentGuess(newGuess);
		console.log("Added key to guess");

		console.log(newGuess);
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

	// After a guess is submitted, add to guess History
	const addToGuessHistory = (submittedGuess) => {};

	return {
		getCurrentGuess,
		getValidGuessState,
		setValidGuessState,
		addToCurrentGuess,
		removeFromCurrentGuess,
	};
}
