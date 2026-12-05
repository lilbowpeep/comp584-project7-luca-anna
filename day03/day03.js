// Day 3 Toboggan Trajectory
// The map has open snow and trees and it repeats forever to the right
// Part 1 counts the trees we hit going right 3 and down 1 each step
// Part 2 checks 5 slopes and multiplies the tree counts together
// Source https://adventofcode.com/2020/day/3
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Source https://nodejs.org/api/path.html#pathjoinpaths
// Source https://nodejs.org/api/console.html#consolelogdata-args
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder

const fs = require('fs');
const path = require('path');

// Each line is one row of the map
const rows = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim().split('\n');
const width = rows[0].length;

// Walks down the map with the given slope and counts the trees
function countTrees(right, down) {
  let trees = 0;
  let x = 0;

  for (let y = 0; y < rows.length; y += down) {
    // The remainder operator wraps us back to the start of the row when we go past the edge
    if (rows[y][x % width] === '#') {
      trees++;
    }
    x += right;
  }

  return trees;
}

const part1 = countTrees(3, 1);
const part2 = countTrees(1, 1) * countTrees(3, 1) * countTrees(5, 1) * countTrees(7, 1) * countTrees(1, 2);

console.log('Part 1:', part1);
console.log('Part 2:', part2);
