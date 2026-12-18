// Usage: node js/run.js <day> [--example]   (or: npm run day -- <day>)
import { readInput } from "./aoc.js";

const day = Number(process.argv[2]);
const example = process.argv.includes("--example");
const mod = await import(`./day${String(day).padStart(2, "0")}.js`);
const data = readInput(day, example);
for (const part of ["part1", "part2"]) {
  const start = performance.now();
  const result = mod[part](data);
  console.log(`${part}: ${result}  (${(performance.now() - start).toFixed(1)} ms)`);
}
