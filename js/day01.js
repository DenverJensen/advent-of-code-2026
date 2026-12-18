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
  return countSet[0].value * countSet[1].value * countSet[2].value;
}

// Count occurrences of each ID in one pass. A Map gives O(1) lookups, versus
// the O(n) includes()/find() scans per line in the array-based version.
function countIds(data) {
  const counts = new Map();
  for (const id of data.split("\n")) counts.set(id, (counts.get(id) ?? 0) + 1);
  return counts;
}

// Keep the best three entries in a single O(n) pass instead of sorting
// every unique ID (O(n log n)). `better(a, b)` is true when count a should
// rank ahead of count b.
function productOfTop3(counts, better) {
  const top = []; // [id, count] pairs, best first, at most 3
  for (const entry of counts) {
    if (top.length === 3 && !better(entry[1], top[2][1])) continue;
    let i = Math.min(top.length, 2);
    if (top.length < 3) top.push(entry);
    while (i > 0 && better(entry[1], top[i - 1][1])) {
      top[i] = top[i - 1];
      i--;
    }
    top[i] = entry;
  }
  return top[0][0] * top[1][0] * top[2][0];
}

export function part1AI(data) {
  return productOfTop3(countIds(data), (a, b) => a > b);
}

// That worked perfectly! The Elves quickly locate all the contraptions, apparatuses, and gizmos they need.

// While they're loaded onto the train, you go to help the Elves looking for the remaining three types of things they need: thingamabobs, thingamajigs, and screws. One of the Elves vaguely recalls her grandfather complaining about how he had to walk all the way across the shed every time he needed a thingamajig, thingamabob, or a screw, since there were always so few containers of each.

// This time, you'll need to identify the three least common IDs in the list. In the example list above, the three least common IDs are 45, 78, and 55; these multiply together to produce 193050.

// Analyze your list of IDs again. What do you get if you multiply together the three IDs which appear least often?

export function part2(data) {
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
  countSet.sort((a, b) => a.count - b.count);
  let countSetString = countSet.map(item => `${item.value} (${item.count})`).join(", ");
  return countSet[0].value * countSet[1].value * countSet[2].value;
}

export function part2AI(data) {
  return productOfTop3(countIds(data), (a, b) => a < b);
}
