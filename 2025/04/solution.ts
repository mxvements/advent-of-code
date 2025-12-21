import { readInput } from "../utils/utils";

/* -------------------------------------------------------------------------- */

const part1 = () => {
	const input = readInput("04/input.txt").split('\n');

	//fewer than 4 rolls of paper in the 8 adjacent positions
	const isAccesible = (arr: string[]): boolean => {
		let adjancent = 0;
		if (arr[4] !== '@') return false;
		for (let i = 0; i < 4; i++) {
			if (arr[i] === '@') adjancent++;
			if (arr[arr.length - 1 - i] === '@') adjancent++;
		}
		return adjancent < 4 ? true : false;
	}

	let result = 0;

	input.forEach((line, i, input) => {
		for (let j = 0; j < line.length; j++) {
			const arr: string[] = [];

			for (let a = -1; a <= 1; a++) {
				for (let b = -1; b <= 1; b++) {
					const value = input[i + a]?.[j + b] ?? " ";
					arr.push(value);
				}
			}
			result += isAccesible(arr) ? 1 : 0;
		}
	});
	return result;

}
/* -------------------------------------------------------------------------- */

//same but with 12-digit numbers
const part2 = () => {

}
/* -------------------------------------------------------------------------- */
console.log("p1", part1());
// console.log("p2", part2());
