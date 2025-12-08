import { readInput } from "../utils/utils";

/* -------------------------------------------------------------------------- */

const part1 = () => {
	const input = readInput("03/test.txt").split('\n');
	//each line is a bank of batteries, we need 2 bateries -> 2 nbr in each line
	//find the largest possible joltage each bank can produce

	input.forEach(bank => {
		const nbrs = [9, 8, 7, 6, 5, 4, 3, 2, 1]
		//first
		let idx = nbrs.map(n => bank.search(n.toString()))
		console.log(idx)
		let firstDigit = 0;
		let firstDigitIdx = bank.length;
		nbrs.forEach((n, i) => {
			if (idx[i] == -1) return; //it is not on the string
			if (idx[i] > firstDigitIdx) return;
			if (n > firstDigit){
				firstDigit = n;
				firstDigitIdx = idx[i];
			}
		})
		console.log("first digit", firstDigit);

		//second
		idx = nbrs.map(n => bank.substring(firstDigitIdx + 1).search(n.toString()))
		// console.log(idx);
		let secondDigit = 0;
		let secondDigitIdx = bank.length;
		nbrs.forEach((n, i) => {
			if (idx[i] == -1) return; //it is not on the string
			if (idx[i] > secondDigitIdx) return;
			if (n > secondDigit){
				secondDigit = n;
				secondDigitIdx = idx[i];
			}
		})
		console.log("sec digit", secondDigit);
		console.log();

	})

}
/* -------------------------------------------------------------------------- */

const part2 = () => {

}
/* -------------------------------------------------------------------------- */
console.log("p1", part1());
console.log("p2", part2());
