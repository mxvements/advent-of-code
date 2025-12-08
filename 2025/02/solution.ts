import { readInput } from "../utils/utils";

/* -------------------------------------------------------------------------- */

//firsID-lastID ->  ranges of ids
// invalid -> sequence of digits repeated twice
const part1 = (): bigint => {
	let invalidIds = 0n;
	readInput("02/input.txt").split(',').forEach(line => {
		// console.log(line)
		const range = line.split('-');
		let start = range[0];
		let end = range[1];
		const startLength = start.length % 2 === 0 ? start.length : start.length + 1;
		const endLength = end.length % 2 === 0 ? end.length : end.length + 1;
		// console.log(startLength, endLength)

		function checkInvalid(opt: bigint, start: bigint, end: bigint): bigint {
			if (opt == BigInt(start) || opt == BigInt(end)) {
				// console.log("invalid eq:", opt);
				return opt;
			}
			else if (opt > BigInt(start) && opt < BigInt(end)) {
				// console.log("invalid rng:", opt)
				return opt;
			}
			return 0n;
		}

		for (let totalLen = startLength; totalLen <= endLength; totalLen+=2) {
			const rootLen = totalLen / 2;
			// roots go from 10^(rootLen-1) to 10^rootLen - 1
			const rootStart = BigInt(10 ** (rootLen - 1));
			const rootEnd = BigInt(10 ** rootLen - 1);
			// console.log(rootStart, rootEnd)
			for (let r = rootStart; r <= rootEnd; r++) {
				const doubled = BigInt(r.toString() + r.toString());
				// console.log(doubled)
				invalidIds += checkInvalid(doubled, BigInt(start), BigInt(end));
			}
		}

	})
	return invalidIds;
}
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
console.log("p1", part1());