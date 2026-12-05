// Day 10 Adapter Array
// Each number is an adapter and it can take input that is 1 2 or 3 jolts lower than it
// The outlet is 0 and our device is 3 higher than the biggest adapter
// Part 1 uses every adapter and multiplies the number of 1 jolt gaps by the number of 3 jolt gaps
// Part 2 counts every different way the adapters can connect the outlet to the device
// Source https://adventofcode.com/2020/day/10
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Source https://nodejs.org/api/path.html#pathjoinpaths
// Source https://nodejs.org/api/console.html#consolelogdata-args
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map

const fs = require('fs');
const path = require('path');

const adapters = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim().split('\n').map(Number);

// Add the outlet and the device to the list and sort it from low to high as numbers
const chain = [0, ...adapters, Math.max(...adapters) + 3].sort((a, b) => a - b);

// Part 1
// Using every adapter means walking the sorted list and counting each gap
let ones = 0;
let threes = 0;

for (let i = 1; i < chain.length; i++) {
  const gap = chain[i] - chain[i - 1];
  if (gap === 1) {
    ones++;
  }
  if (gap === 3) {
    threes++;
  }
}

const part1 = ones * threes;

// Part 2
// There are too many ways to list them all so we count them instead
// The ways to reach an adapter is the ways to reach the ones 1 and 2 and 3 below it added together
// There is 1 way to be at the outlet and a joltage that is not in the list adds 0
const ways = new Map();
ways.set(0, 1);

for (let i = 1; i < chain.length; i++) {
  const jolt = chain[i];
  ways.set(jolt, (ways.get(jolt - 1) || 0) + (ways.get(jolt - 2) || 0) + (ways.get(jolt - 3) || 0));
}

const part2 = ways.get(chain[chain.length - 1]);

console.log('Part 1:', part1);
console.log('Part 2:', part2);
