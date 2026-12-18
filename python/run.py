"""Usage: python3 python/run.py <day> [--example]"""
import importlib
import sys
import time

from aoc import read_input

day = int(sys.argv[1])
example = "--example" in sys.argv
mod = importlib.import_module(f"day{day:02d}")
data = read_input(day, example)
for part in ("part1", "part2"):
    start = time.perf_counter()
    result = getattr(mod, part)(data)
    print(f"{part}: {result}  ({(time.perf_counter() - start) * 1000:.1f} ms)")
