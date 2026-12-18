#!/usr/bin/env bash
# Usage: scripts/new-day.sh <day>
# Creates python/dayNN.py and js/dayNN.js from templates and downloads your
# input once into inputs/ (gitignored). Needs AOC_SESSION in .env.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p inputs
day=$((10#$1)); nn=$(printf "%02d" "$day")

[ -f "python/day$nn.py" ] || cat > "python/day$nn.py" <<PY
"""Day $day: https://adventofcode.com/2026/day/$day"""


def part1(data: str):
    lines = data.splitlines()
    return None


def part2(data: str):
    lines = data.splitlines()
    return None
PY

[ -f "js/day$nn.js" ] || cat > "js/day$nn.js" <<JS
// Day $day: https://adventofcode.com/2026/day/$day

export function part1(data) {
  const lines = data.split("\n");
  return null;
}

export function part2(data) {
  const lines = data.split("\n");
  return null;
}
JS

touch "inputs/day$nn.example.txt"
if [ ! -s "inputs/day$nn.txt" ]; then
  [ -f .env ] && source .env
  if [ -z "${AOC_SESSION:-}" ]; then
    echo "No AOC_SESSION in .env; paste your input into inputs/day$nn.txt"
  else
    # The AoC creator asks automated tools to identify themselves in the User-Agent.
    curl -fsS --cookie "session=$AOC_SESSION" \
      -A "${AOC_USER_AGENT:-github.com/DenverJensen/advent-of-code-2026 via curl}" \
      "https://adventofcode.com/2026/day/$day/input" -o "inputs/day$nn.txt"
    echo "Downloaded inputs/day$nn.txt"
  fi
fi
echo "Ready: python/day$nn.py and js/day$nn.js"
