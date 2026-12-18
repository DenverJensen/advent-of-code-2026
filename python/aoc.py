from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def read_input(day: int, example: bool = False) -> str:
    name = f"day{day:02d}{'.example' if example else ''}.txt"
    return (ROOT / "inputs" / name).read_text().rstrip("\n")
