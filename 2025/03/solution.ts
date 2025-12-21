import { readInput } from "../utils/utils";

/* -------------------------------------------------------------------------- */

const part1 = () => {
	const input = readInput("03/input.txt").split('\n');
	//each line is a bank of batteries, we need 2 bateries -> 2 nbr in each line
	//find the largest possible joltage each bank can produce
	let result: number[] = [];
	input.forEach(bank => {
		let firstDigit = -1;
		let best = -1;
		for (const ch of bank) {
			const d = Number(ch);
			if (firstDigit !== -1) {
				const newBest = firstDigit * 10 + d;
				best = Math.max(best, newBest)
			}
			firstDigit = Math.max(firstDigit, d)
		}
		result.push(best);
	})
	console.log(result)
	return result.reduce((prev, current) => prev + current, 0)
}
/* -------------------------------------------------------------------------- */

//same but with 12-digit numbers
const part2 = () => {
	const input = readInput("03/input.txt").split('\n');
	const maxJoltageBank = (bank: string, k: number) => {
		const stack: string[] = [];
		let toRemove = bank.length - k;

		for (const ch of bank) {
			while (stack.length > 0 && stack[stack.length - 1] < ch && toRemove > 0) {
				// if ch is lower than the last number, we pop it
				stack.pop();
				toRemove--;
			}
			stack.push(ch);
			// console.log(stack);
		}
		// while (toRemove > 0) {
		// 	stack.pop();
		// 	toRemove--;
		// }
		return Number(stack.slice(0, k).join(""))
	}
	return input.map(bank => maxJoltageBank(bank, 12)).reduce((a, b) => a + b, 0)
}
/* -------------------------------------------------------------------------- */
// console.log("p1", part1());
console.log("p2", part2());
