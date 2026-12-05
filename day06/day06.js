// Day 6 Custom Customs
// Groups are split up by blank lines and each line is one person
// Each letter is a question that person answered yes to
// Part 1 counts questions anyone in the group answered and Part 2 counts questions everyone answered
// Source https://adventofcode.com/2020/day/6
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Source https://nodejs.org/api/path.html#pathjoinpaths
// Source https://nodejs.org/api/console.html#consolelogdata-args
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/size
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes

const fs = require('fs');
const path = require('path');

const groups = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim().split('\n\n');

let part1 = 0;
let part2 = 0;

for (const group of groups) {
  const people = group.split('\n');

  // Part 1
  // Joining everyone puts all the answers in one string and a Set only keeps one copy of each letter
  part1 += new Set(people.join('')).size;

  // Part 2
  // A letter everyone answered has to be in the first persons answers so we only check those letters
  for (const letter of people[0]) {
    if (people.every((person) => person.includes(letter))) {
      part2++;
    }
  }
}

console.log('Part 1:', part1);
console.log('Part 2:', part2);
