import { readInput } from "../utils/utils";

/* -------------------------------------------------------------------------- */

function part1(): number {
	const input = readInput("01/input.txt").split('\n');
	let dial = 50; //start point
	const dialClick = 100;
	let zero = 0;
	input.forEach(line => {
		const rotation = line.charAt(0).trim();
		const distance = Number(line.slice(1).trim()) % dialClick;
		console.log(rotation, distance)
		if (rotation === "L") dial -= distance;
		else if (rotation === "R") dial += distance;
		else {
			console.error("Wrong rotation");
			throw Error("Wrong rotation");
		}
		console.log("dial", dial);
		if (dial < 0) dial +=  dialClick ;
		else if (dial >= dialClick) dial -= dialClick;
		console.log("dial after click", dial)
		if (dial === 0) zero += 1;
	})
	console.log("zeroed: ", zero)
	return zero;
}

/* -------------------------------------------------------------------------- */

console.log("part01", part1());