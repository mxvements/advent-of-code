import { readInput } from "../utils/utils";

/* -------------------------------------------------------------------------- */

function part1(): number {
	const input = readInput("01/input.txt").split("\n");
	let dial = 50; //start point
	const dialClick = 100;
	let afterRotation = 0;
	input.forEach(line => {
		const rotation = line.charAt(0).trim();
		const distance = Number(line.slice(1).trim()) % dialClick;

		let delta = rotation === "L" ? -distance % dialClick : distance % dialClick;
		dial += delta;

		if (dial < 0) dial += dialClick;
		else if (dial >= dialClick) dial -= dialClick;

		if (dial === 0) afterRotation += 1;
	})
	// console.log("zeroed: ", afterRotation)
	return afterRotation;
}

/* -------------------------------------------------------------------------- */

function part2(): number {
	const input = readInput("01/input.txt").split('\n');
	let dial = 50; //start point
	const dialClick = 100;
	let spins = 0;
	let afterRotation = 0;
	input.forEach(line => {
		const rotation = line.charAt(0).trim();
		const distance = Number(line.slice(1).trim());
		spins += Math.floor(distance / dialClick);

		const oDial = dial;
		const delta = rotation === "L" ? -distance % dialClick : distance % dialClick;
		dial += delta;

		if (dial < 0 && oDial > 0) spins++;
		if (dial > dialClick) spins++;

		if (dial < 0) dial += dialClick;
		else if (dial >= dialClick) dial -= dialClick;

		if (dial === 0) afterRotation += 1;
	})
	// console.log("zeroed: ", afterRotation, spins);
	return afterRotation + spins;
}

/* -------------------------------------------------------------------------- */

console.log("part1", part1());
console.log("part2", part2());
