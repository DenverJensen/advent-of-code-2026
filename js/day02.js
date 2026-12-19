// Day 2: https://adventofcode.com/2026/day/2

// You ride the train to its first stop: a large farm surrounded by fields. 
// The Elves explain that you're not actually here for anything the farm grows; 
// apparently, this farm also collects thunder from passing storms. This explains the surprisingly rumbly crates being loaded onto the train.

// In an attempt to distance yourself from the noise, you take a walk and explore some of the farm. After a few minutes, you come across some Elves tinkering with an interesting-looking robot.

// From a brief conversation, you learn that the robot's job is to follow a long series of colorful waypoints, automatically watering, fertilizing, and weeding as it travels. 
// The Elves are trying to figure out how far the robot's current program will take it.

// The waypoints appear in a repeating pattern of six colors: red (r), orange (o), yellow (y), green (g), blue (b), and violet (v). The robot starts at a red waypoint. 
// So, the first few waypoints look like this:

// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv...
// The robot has a program (your puzzle input) which tells it which color of waypoint to go to next. 
// The robot always goes to the very next waypoint of the indicated color. 
// So, if the robot were at a red waypoint, an instruction of o would cause it to travel a distance of 1 (to the waypoint directly in front of it), while an instruction of r would cause it to travel a distance of 6 before it found the next red waypoint.

// For example, using ^ to mark the robot's current position, suppose the robot had a program of obbvb:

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
// However, the robot's actual program is much longer. Starting at a red waypoint, what distance would the program cause the robot to travel?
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
  // If the starting node is the same as the ending node, return 6 (the distance to the next occurrence of the same color).
  if (startingNode === EndingNode) {
    return 6;
  }
  // If the starting node is null, return the index of the ending node in the template.
  if (!EndingNode) {
    return 0;
  }
  startingIndex = template.indexOf(startingNode);
  // If the starting node is not found, and EndingNode is found, set startingIndex to 0 
  // (the starting position).
  if (!startingNode && EndingNode) {
    startingIndex = 0;
  }
  endingIndex = template.indexOf(EndingNode, startingIndex);
  const distance = endingIndex - startingIndex;

  return distance;
}


// Each color's position in the repeating 6-waypoint cycle, looked up by char code.
const COLOR_INDEX = new Int8Array(128).fill(-1);
[..."roygbv"].forEach((c, i) => (COLOR_INDEX[c.charCodeAt(0)] = i));

// Track only the robot's position in the cycle (0-5). The distance to the next
// waypoint of color t from position p is ((t - p + 5) % 6) + 1, which yields 1-6
// and gives 6 when t === p. One pass with no string searching: O(n).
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


export function part2(data) {
  const lines = data.split("\n");
  // return null;
}
