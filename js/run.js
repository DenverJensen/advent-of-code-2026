// Usage: node js/run.js <day> [--example] [--watch]   (or: npm run day -- <day>)
// --watch (or just "watch") re-runs the day every time a file in js/ or inputs/ changes.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { readInput } from "./aoc.js";

const args = process.argv.slice(2);
const isWatch = (a) => a === "--watch" || a === "watch";

if (args.some(isWatch)) {
  // Restart this script under Node's built-in watch mode.
  const rest = args.filter((a) => !isWatch(a));
  const root = fileURLToPath(new URL("..", import.meta.url));
  const child = spawn(
    process.execPath,
    [`--watch-path=${root}js`, `--watch-path=${root}inputs`, fileURLToPath(import.meta.url), ...rest],
    { stdio: "inherit" },
  );
  for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));
  child.on("exit", (code) => process.exit(code ?? 0));
} else {
  const day = Number(args[0]);
  const example = args.includes("--example") || args.includes("example");
  const mod = await import(`./day${String(day).padStart(2, "0")}.js`);
  const data = readInput(day, example);
  for (const part of ["part1", "part2"]) {
    if (typeof mod[part] !== "function") {
      console.log(`${part}: (not written yet)`);
      continue;
    }
    const start = performance.now();
    const result = mod[part](data);
    console.log(`${part}: ${result}  (${(performance.now() - start).toFixed(1)} ms)`);
  }
}
