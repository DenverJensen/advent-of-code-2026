// Day 1: Dusty Shed
// https://adventofcode.com/2026/day/1
//
// Input: one container ID number per line.
//
// Part 1: find the three IDs that appear most often in the list and
// multiply them together.
// Example answer: 186276 (run with --example)
//
// Part 2: unlocks after you submit part 1.

export function part1(data) {
  const lines = data.split("\n");
  const countSet = [];
  const usedAnswers = [];
  for(const line of lines) {
    if(usedAnswers.includes(line)) {
      countSet.find(item => item.value === line).count++;
    }else{
      countSet.push({value: line, count: 1});
      usedAnswers.push(line);
    }
  }
  countSet.sort((a, b) => b.count - a.count);
  let countSetString = countSet.map(item => `${item.value} (${item.count})`).join(", ");
  return countSet[0].value * countSet[1].value * countSet[2].value;
}

// export function part2(data) { 
//   const lines = data.split("\n");
//   return lines;
// }
