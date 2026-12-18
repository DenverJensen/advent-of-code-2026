"""Usage: python3 python/run.py <day> [--example] [--watch]

--watch re-runs the day every time a .py file or that day's input changes.
"""
import importlib
import subprocess
import sys
import time
from pathlib import Path

from aoc import ROOT, read_input


def watch(day: int) -> None:
    args = [sys.executable, __file__] + [a for a in sys.argv[1:] if a not in ("--watch", "watch")]
    files = lambda: list((ROOT / "python").glob("*.py")) + list((ROOT / "inputs").glob(f"day{day:02d}*.txt"))
    stamp = lambda: {f: f.stat().st_mtime for f in files()}
    last = None
    while True:
        now = stamp()
        if now != last:
            print("\033[2J\033[H", end="")  # clear the terminal
            print(f"--- day {day} @ {time.strftime('%H:%M:%S')} (Ctrl+C to stop) ---", flush=True)
            subprocess.run(args)
            last = now
        time.sleep(0.5)


def main() -> None:
    day = int(sys.argv[1])
    if "--watch" in sys.argv or "watch" in sys.argv:
        try:
            watch(day)
        except KeyboardInterrupt:
            pass
        return
    example = "--example" in sys.argv or "example" in sys.argv
    mod = importlib.import_module(f"day{day:02d}")
    data = read_input(day, example)
    for part in ("part1", "part2"):
        if not hasattr(mod, part):
            print(f"{part}: (not written yet)")
            continue
        start = time.perf_counter()
        result = getattr(mod, part)(data)
        print(f"{part}: {result}  ({(time.perf_counter() - start) * 1000:.1f} ms)")


main()
