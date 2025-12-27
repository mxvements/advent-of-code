import { readInput } from "../utils/utils";

/* -------------------------------------------------------------------------- */

const part1 = () => {
	const input = readInput("04/test.txt").split('\n');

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

	let result = 0

	input.forEach((line, i, input) => {
		for (let j = 0; j < line.length; j++) {
			const arr: string[] = [];

			for (let a = -1; a <= 1; a++) {
				for (let b = -1; b <= 1; b++) {
					const value = input[i + a]?.[j + b] ?? " ";
					arr.push(value);
				}
			}
			const b = isAccesible(arr)
			result += b ? 1 : 0;
		}
	});
	return result;

}
/* -------------------------------------------------------------------------- */

//same but with 12-digit numbers
const part2 = () => {
	type d04 = {
		count: number,
		arr: string[]
	}
	const input = readInput("04/test.txt").split('\n');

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

	const getAccesible = (data: d04): d04 => {
		let { count, arr } = data;
		let copy: string[] = [];
		arr.forEach((line, i, input) => {
			let copyLine: string = "";

			for (let j = 0; j < line.length; j++) {
				const arr: string[] = [];

				for (let a = -1; a <= 1; a++) {
					for (let b = -1; b <= 1; b++) {
						const value = input[i + a]?.[j + b] ?? " ";
						arr.push(value);
					}
				}
				const b = isAccesible(arr)
				count += b ? 1 : 0;
				copyLine += (b ? 'x' : line[j]);

			}
			copy.push(copyLine);
		});

		return { count, arr: copy }
	}

	let count = 0;
	let arr = input;
	let result = getAccesible({ count, arr });
	count = result.count, arr = result.arr;
	while (count !== 0) {
		let result = getAccesible({ count, arr });
		count = result.count, arr = result.arr;


	}

	console.log(count)
	return result;

}
/* -------------------------------------------------------------------------- */
// console.log("p1", part1());
console.log("p2", part2());
