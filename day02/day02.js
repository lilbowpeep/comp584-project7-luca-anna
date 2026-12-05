// Day 2 Password Philosophy
// Each line has a policy and a password and we count how many passwords follow the policy
// Part 1 the letter has to show up between the low and high number of times
// Part 2 the letter has to be at exactly one of the two positions
// Source https://adventofcode.com/2020/day/2
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Source https://nodejs.org/api/path.html#pathjoinpaths
// Source https://nodejs.org/api/console.html#consolelogdata-args
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment

const fs = require('fs');
const path = require('path');

const lines = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim().split('\n');

let part1 = 0;
let part2 = 0;

for (const line of lines) {
  // Splitting on spaces gives the range then the letter then the password
  const [range, letterPart, password] = line.split(' ');
  // The range splits on the dash into the low and high numbers
  const [low, high] = range.split('-').map(Number);
  // The letter has a colon after it so we only take the first character
  const letter = letterPart[0];

  // Part 1
  // filter keeps only the matching letters so the length is how many times it shows up
  const count = password.split('').filter((ch) => ch === letter).length;
  if (count >= low && count <= high) {
    part1++;
  }

  // Part 2
  // The puzzle counts positions starting at 1 so we subtract 1 to get the JavaScript index
  // Comparing the two true or false values with not equal is only true when exactly one of them is true
  const first = password[low - 1] === letter;
  const second = password[high - 1] === letter;
  if (first !== second) {
    part2++;
  }
}

console.log('Part 1:', part1);
console.log('Part 2:', part2);
