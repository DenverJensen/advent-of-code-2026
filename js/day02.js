// Day 2: https://adventofcode.com/2026/day/2

// You ride the train to its first stop: a large farm surrounded by fields.
// The Elves explain that you're not actually here for anything the farm grows;
// apparently, this farm also collects thunder from passing storms. This
// explains the surprisingly rumbly crates being loaded onto the train.

// In an attempt to distance yourself from the noise, you take a walk and
// explore some of the farm. After a few minutes, you come across some Elves
// tinkering with an interesting-looking robot.

// From a brief conversation, you learn that the robot's job is to follow a
// long series of colorful waypoints, automatically watering, fertilizing, and
// weeding as it travels. The Elves are trying to figure out how far the
// robot's current program will take it.

// The waypoints appear in a repeating pattern of six colors: red (r),
// orange (o), yellow (y), green (g), blue (b), and violet (v). The robot
// starts at a red waypoint. So, the first few waypoints look like this:

// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv...

// The robot has a program (your puzzle input) which tells it which color of
// waypoint to go to next. The robot always goes to the very next waypoint of
// the indicated color. So, if the robot were at a red waypoint, an instruction
// of o would cause it to travel a distance of 1 (to the waypoint directly in
// front of it), while an instruction of r would cause it to travel a distance
// of 6 before it found the next red waypoint.

// For example, using ^ to mark the robot's current position, suppose the robot
// had a program of obbvb:

// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
// ^ initial robot position

// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
//  ^ robot travels distance 1 to next orange waypoint

// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
//     ^ robot travels distance 3 to next blue waypoint

// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
//           ^ robot travels distance 6 to next blue waypoint

// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
//            ^ robot travels distance 1 to next violet waypoint

// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
//                 ^ robot travels distance 5 to next blue waypoint

// After these instructions, the robot has traveled a total distance of 16.

// Here are a few more examples:

// A robot with program roygbv would travel a total distance of 11.
// A robot with program vbgyor would travel a total distance of 30.
// A robot with program vvvvvv would travel a total distance of 35.

// However, the robot's actual program is much longer. Starting at a red
// waypoint, what distance would the program cause the robot to travel?
const template = "roygbvroygbv";

export function part1(testData) {
  var StepCount = 0;
  StepCount += makeStep(null, testData.charAt(0));
  for (var i = 0; i < testData.length; i++) {
    StepCount += makeStep(testData.charAt(i), testData.charAt(i + 1));
  }
  return StepCount;
}

const makeStep = (startingNode, EndingNode) => {
  var startingIndex = 0;
  var endingIndex = 0;
  // If the starting node is the same as the ending node, return 6
  // (the distance to the next occurrence of the same color).
  if (startingNode === EndingNode) {
    return 6;
  }
  // If the starting node is null, return the index of the ending node in the
  // template.
  if (!EndingNode) {
    return 0;
  }
  startingIndex = template.indexOf(startingNode);
  // If the starting node is not found, and EndingNode is found, set
  // startingIndex to 0 (the starting position).
  if (!startingNode && EndingNode) {
    startingIndex = 0;
  }
  endingIndex = template.indexOf(EndingNode, startingIndex);
  const distance = endingIndex - startingIndex;

  return distance;
}


// Each color's position in the repeating 6-waypoint cycle, looked up by
// char code.
const COLOR_INDEX = new Int8Array(128).fill(-1);
[..."roygbv"].forEach((c, i) => (COLOR_INDEX[c.charCodeAt(0)] = i));

// Track only the robot's position in the cycle (0-5). The distance to the
// next waypoint of color t from position p is ((t - p + 5) % 6) + 1, which
// yields 1-6 and gives 6 when t === p. One pass with no string searching: O(n).
export function part1AI(data) {
  let pos = 0; // starts on red
  let total = 0;
  for (let i = 0; i < data.length; i++) {
    const t = COLOR_INDEX[data.charCodeAt(i)];
    if (t < 0) continue; // skip newlines and any other stray characters
    total += ((t - pos + 5) % 6) + 1;
    pos = t;
  }
  return total;
}


// Unfortunately, you've confirmed the Elves' suspicions: this program simply
// won't take the robot far enough.

// The Elves would just give the robot a longer program, but some of the keys
// on their keyboard are broken, so they can't type the letters they need. The
// only thing they can do is rearrange the colors in the existing program.

// However, they do know a trick for making the robot travel long distances.
// Whenever the robot is about to move, it should always get the instruction
// that would cause it to move the furthest. So, if the robot is at an orange
// waypoint, it would be best if the robot's next instruction were o (for
// distance 6); if there aren't any o instructions left, the next-best
// instruction would be r (for distance 5), and so on.

// So, your job is to rearrange the colors in the robot's program so that each
// color causes the robot to move as far as possible. For example, suppose the
// robot had an initial program of rybryb:

// - The robot starts at a red waypoint.
// - The first instruction in the rearranged program could be r (distance 6),
//   y (distance 2), or b (distance 4), so the first instruction should be r.
// - The next instruction could again be r (distance 6), y (distance 2), or
//   b (distance 4), so the next instruction should be r.
// - Next, there are no more r instructions left to use; the options are
//   y (distance 2) or b (distance 4). So, the next instruction should be b.
// - Now, the options are b (distance 6) or y (distance 4), so the next
//   instruction should again be b.
// - Finally, the only instructions left are all y, so the last two
//   instructions will both be y (distance 4, then distance 6).

// So, the program rybryb could be rearranged into rrbbyy, giving a total
// distance of 32.

// Here are a few more examples:

// - The program vrvbvg could be rearranged into rvvvbg, a total distance of 33.
// - The program groovyyoyo could be rearranged for a total distance of 55.
// - The program roygbvroygbvroygbv could be rearranged for a total distance
//   of 103.

// Use the Elves' trick to rearrange the instructions in the program. Starting
// at a red waypoint, what distance would the rearranged program cause the
// robot to travel?

export function part2(data) {
  
  const leftover = { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 };
  for (const letter of data) {
    if (letter in leftover) {
      leftover[letter] += 1; // anything else (like newlines) is ignored
    }
  }

  // Step 2: walk the robot, always picking the move that goes the furthest.
  let current = "r"; // the robot starts on a red waypoint
  let total = 0;
  let movesLeft = Object.values(leftover).reduce((sum, n) => sum + n, 0);

  while (movesLeft > 0) {
    // Look at every color we still have, and keep the one that travels furthest.
    let bestColor = null;
    let bestDistance = 0;
    for (const color of "roygbv") {
      if (leftover[color] === 0) continue; // none of this color left to use

      const distance = distanceBetween(current, color);
      if (distance > bestDistance) {
        bestColor = color;
        bestDistance = distance;
      }
    }

    // Use that instruction: move the robot and cross one off the count.
    total += bestDistance;
    current = bestColor;
    leftover[bestColor] -= 1;
    movesLeft -= 1;
  }

  return total;
}

// How far the robot travels to reach the next `to` waypoint when it is
// standing on a `from` waypoint. Going to the same color is a full lap (6).
// We search the doubled template "roygbvroygbv" so we never run off the end:
//   distanceBetween("b", "o") -> start at index 4 ("b"), next "o" is at
//   index 7, so the distance is 7 - 4 = 3.
const distanceBetween = (from, to) => {
  if (from === to) {
    return 6;
  }
  const fromIndex = template.indexOf(from);
  const toIndex = template.indexOf(to, fromIndex);
  return toIndex - fromIndex;
};


// The greedy rule always prefers the current color (distance 6), so once the
// robot lands on a color it uses up every instruction of that color before
// moving on. When that color runs out, the furthest remaining move is to the
// color just behind it in the cycle (distance 5), then two behind (4), etc.
// So we only count each color, then visit each color at most once: the first
// step onto it costs d, and each remaining copy costs a full lap of 6.
// O(n) to count, then at most 6 short scans, with no per-instruction loop.
export function part2AI(data) {
  const counts = new Array(6).fill(0);
  for (let i = 0; i < data.length; i++) {
    const t = COLOR_INDEX[data.charCodeAt(i)];
    if (t >= 0) counts[t]++;
  }

  let pos = 0; // starts on red
  let total = 6 * counts[0]; // any red instructions are full laps right away
  counts[0] = 0;

  for (;;) {
    // Look for the furthest remaining color: distance 5 is one step behind.
    let d = 5;
    while (d > 0 && counts[(pos + d) % 6] === 0) d--;
    if (d === 0) break; // no instructions left

    pos = (pos + d) % 6;
    total += d + 6 * (counts[pos] - 1);
    counts[pos] = 0;
  }
  return total;
}
