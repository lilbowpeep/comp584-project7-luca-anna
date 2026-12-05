// Day 9 Encoding Error
// After the first 25 numbers every number should be the sum of two of the 25 numbers before it
// Part 1 finds the first number that breaks that rule
// Part 2 finds a run of numbers in a row that adds up to the Part 1 number and adds the smallest and largest in it
// Source https://adventofcode.com/2020/day/9
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Source https://nodejs.org/api/path.html#pathjoinpaths
// Source https://nodejs.org/api/console.html#consolelogdata-args
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax

const fs = require('fs');
const path = require('path');

const numbers = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim().split('\n').map(Number);

// Checks every pair in the list to see if two different numbers add up to the target
function hasPairSum(list, target) {
  for (let a = 0; a < list.length; a++) {
    for (let b = a + 1; b < list.length; b++) {
      if (list[a] !== list[b] && list[a] + list[b] === target) {
        return true;
      }
    }
  }
  return false;
}

// Part 1
// slice gives the 25 numbers right before position i
let part1;

for (let i = 25; i < numbers.length; i++) {
  if (!hasPairSum(numbers.slice(i - 25, i), numbers[i])) {
    part1 = numbers[i];
    break;
  }
}

// Part 2
// Start at each position and keep adding the next number until the total hits the target or goes over
let part2;

for (let start = 0; start < numbers.length; start++) {
  let total = numbers[start];

  for (let end = start + 1; end < numbers.length && total < part1; end++) {
    total += numbers[end];

    if (total === part1) {
      // slice does not include the end index so we add 1
      const range = numbers.slice(start, end + 1);
      part2 = Math.min(...range) + Math.max(...range);
    }
  }
}

console.log('Part 1:', part1);
console.log('Part 2:', part2);
