// Day 1 Report Repair
// Finds the numbers in the list that add up to 2020 and multiplies them together
// Part 1 uses two numbers and Part 2 uses three numbers
// Source https://adventofcode.com/2020/day/1
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Source https://nodejs.org/api/path.html#pathjoinpaths
// Source https://nodejs.org/api/console.html#consolelogdata-args
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set

// require loads a module and fs is the built in file system module
const fs = require('fs');
// path is a built in module with helpers for file paths
const path = require('path');

// __dirname is the folder this file is in so node can always find input.txt
// readFileSync with utf8 gives back text instead of raw bytes
// trim removes the empty line at the end and split makes an array with one line per spot
// map with Number turns every line from a string into a number
const numbers = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim().split('\n').map(Number);

// Part 1
// For each number the partner it needs is 2020 minus that number
// A Set can tell us right away if we already saw that partner
let part1;
const seen = new Set();

for (const n of numbers) {
  if (seen.has(2020 - n)) {
    part1 = n * (2020 - n);
  }
  seen.add(n);
}

// Part 2
// Three loops try every group of three numbers
// Starting j after i and k after j means we never use the same number twice
let part2;

for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    for (let k = j + 1; k < numbers.length; k++) {
      if (numbers[i] + numbers[j] + numbers[k] === 2020) {
        part2 = numbers[i] * numbers[j] * numbers[k];
      }
    }
  }
}

console.log('Part 1:', part1);
console.log('Part 2:', part2);
