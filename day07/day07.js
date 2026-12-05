// Day 7 Handy Haversacks
// Each line is a rule that says which bags go inside a bag and how many
// Part 1 counts how many bag colors can end up holding a shiny gold bag
// Part 2 counts how many bags in total are inside one shiny gold bag
// Source https://adventofcode.com/2020/day/7
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Source https://nodejs.org/api/path.html#pathjoinpaths
// Source https://nodejs.org/api/console.html#consolelogdata-args
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some
// Source https://developer.mozilla.org/en-US/docs/Glossary/Recursion

const fs = require('fs');
const path = require('path');

const lines = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim().split('\n');

// rules maps each outer color to a list of the bags inside it and how many of each
const rules = new Map();

for (const line of lines) {
  // Splitting on bags contain gives the outer color and the rest of the sentence
  const [outer, inside] = line.split(' bags contain ');
  const contents = [];

  // matchAll finds every number followed by a two word color
  // A line that says no other bags has no numbers so its list stays empty
  for (const match of inside.matchAll(/(\d+) (\w+ \w+) bag/g)) {
    contents.push({ count: Number(match[1]), color: match[2] });
  }

  rules.set(outer, contents);
}

// Part 1
// A bag can hold shiny gold if shiny gold is directly inside it or if any bag inside it can hold shiny gold
// The function calls itself for the bags inside which is recursion
function canHoldGold(color) {
  return rules.get(color).some((bag) => bag.color === 'shiny gold' || canHoldGold(bag.color));
}

let part1 = 0;
for (const color of rules.keys()) {
  if (canHoldGold(color)) {
    part1++;
  }
}

// Part 2
// For each bag inside we count the bag itself plus everything inside it and multiply by how many there are
// A bag with nothing inside adds 0 so the recursion stops there
function countInside(color) {
  let total = 0;
  for (const bag of rules.get(color)) {
    total += bag.count * (1 + countInside(bag.color));
  }
  return total;
}

const part2 = countInside('shiny gold');

console.log('Part 1:', part1);
console.log('Part 2:', part2);
