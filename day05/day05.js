// Day 5 Binary Boarding
// Each boarding pass uses F and B to pick the row and L and R to pick the column
// The seat ID is the row times 8 plus the column
// Part 1 finds the highest seat ID and Part 2 finds our seat which is the one missing ID
// Source https://adventofcode.com/2020/day/5
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Source https://nodejs.org/api/path.html#pathjoinpaths
// Source https://nodejs.org/api/console.html#consolelogdata-args
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax

const fs = require('fs');
const path = require('path');

const passes = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim().split('\n');

// Cutting the range in half each time is the same as reading a binary number
// F and L mean the lower half so they become 0 and B and R mean the upper half so they become 1
// Times 8 plus the column is the same as the whole 10 digit binary number so it is already the seat ID
// parseInt with 2 reads the string as base 2
const seatIds = passes.map(function (pass) {
  const binary = pass.replace(/[FL]/g, '0').replace(/[BR]/g, '1');
  return parseInt(binary, 2);
});

// Math.max takes separate numbers so the spread syntax unpacks the array into them
const part1 = Math.max(...seatIds);

// sort compares as text by default so we pass a function that sorts as numbers
// When the next ID jumps by 2 the seat in between is ours
const sorted = seatIds.sort((a, b) => a - b);
let part2;

for (let i = 0; i < sorted.length - 1; i++) {
  if (sorted[i + 1] - sorted[i] === 2) {
    part2 = sorted[i] + 1;
  }
}

console.log('Part 1:', part1);
console.log('Part 2:', part2);
