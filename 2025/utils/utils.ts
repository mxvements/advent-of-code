import fs from "fs";
import path from "path";

export function readInput(day: string): string {
	const filePath = path.join("./", day);
	// console.log(filePath)
	  return fs.readFileSync(filePath, "utf-8").trim();
}