import { readInput } from "../utils/utils";

/* -------------------------------------------------------------------------- */

//firsID-lastID ->  ranges of ids
// invalid -> sequence of digits repeated twice
const part1 = (): bigint => {
	let invalidIds = 0n;
	readInput("02/input.txt").split(',').forEach(line => {
		// console.log(line)
		const [start, end] = line.split('-');
		const startBI = BigInt(start);
		const endBI = BigInt(end);

		function checkInvalid(opt: bigint,): bigint {
			if (opt >= startBI && opt <= endBI) {
				// console.log("invalid rng:", opt)
				return opt;
			}
			return 0n;
		}

		const startLength = start.length % 2 === 0 ? start.length : start.length + 1;
		const endLength = end.length % 2 === 0 ? end.length : end.length + 1;
		// console.log(startLength, endLength)

		for (let totalLen = startLength; totalLen <= endLength; totalLen += 2) {
			const rootLen = totalLen / 2;
			// roots go from 10^(rootLen-1) to 10^rootLen - 1
			const rootStart = BigInt(10 ** (rootLen - 1));
			const rootEnd = BigInt(10 ** rootLen - 1);
			// console.log(rootStart, rootEnd)
			for (let r = rootStart; r <= rootEnd; r++) {
				const doubled = BigInt(r.toString().repeat(2));
				// console.log(doubled)
				invalidIds += checkInvalid(doubled);
			}
		}

	})
	return invalidIds;
}
/* -------------------------------------------------------------------------- */

const part2 = (): bigint => {
	let invalidIds = 0n;
	readInput("02/input.txt").split(',').forEach(line => {
		// console.log(line)
		const [startS, endS] = line.split('-');
		const start = BigInt(startS);
		const end = BigInt(endS);
		const maxDigits =  endS.length;

		function checkInvalid(opt: bigint): bigint {
			if (opt >= start && opt <= end) {
				// console.log("invalid rng:", opt)
				return opt;
			}
			return 0n;
		}

		for (let repetition = 2; repetition <= maxDigits; repetition++) {

			const maxRootLength = Math.floor(maxDigits / repetition);
            if (maxRootLength < 1) continue;

			for (let rootLen = 1; rootLen <= maxRootLength; rootLen++) {
				// roots go from 10^(rootLen-1) to 10^rootLen - 1
				const rootStart = BigInt(10 ** (rootLen - 1));
				const rootEnd = BigInt(10 ** rootLen - 1);
				// console.log(rootStart, rootEnd)
				for (let r = rootStart; r <= rootEnd; r++) {
					const repeated = BigInt(r.toString().repeat(repetition));
					// console.log(doubled)
					invalidIds += checkInvalid(repeated);
				}
			}
		}


	})
	return invalidIds;
}
/* -------------------------------------------------------------------------- */
console.log("p1", part1());
console.log("p2", part2());
