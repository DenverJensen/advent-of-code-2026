# Advent of Code 2026

My solutions to [Advent of Code 2026](https://adventofcode.com/2026) (12 days), in **Python** and **JavaScript**.

| Day | Python | JavaScript |
|----:|:------:|:----------:|
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | | |
| 8 | | |
| 9 | | |
| 10 | | |
| 11 | | |
| 12 | | |

## Layout

```
python/dayNN.py   Python solution (part1, part2)
js/dayNN.js       JavaScript solution (part1, part2)
inputs/           puzzle inputs, kept local only (gitignored)
scripts/new-day.sh  scaffold a day + download its input once
```

## Usage

```sh
cp .env.example .env              # add your AoC session cookie
scripts/new-day.sh 1              # create day 1 files, fetch input
python3 python/run.py 1           # run Python  (add --example for the example input)
node js/run.js 1                  # run JavaScript (or: npm run day -- 1)

python3 python/run.py 1 --watch   # re-run Python on every save
npm run watch -- 1                # re-run JavaScript on every save
```

Requires Python 3.9+ and Node 18+. No dependencies.

## Notes

Puzzle text and inputs are not committed, as the
[Advent of Code FAQ](https://adventofcode.com/about) asks.
Inputs are downloaded once and cached locally.
