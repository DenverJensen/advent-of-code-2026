import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export function readInput(day, example = false) {
  const name = `day${String(day).padStart(2, "0")}${example ? ".example" : ""}.txt`;
  return readFileSync(join(ROOT, "inputs", name), "utf8").replace(/\n+$/, "");
}
