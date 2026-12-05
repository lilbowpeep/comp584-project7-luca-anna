// Day 8 Handheld Halting
// The input is a small program with one instruction per line
// acc adds to the accumulator and jmp jumps to another line and nop does nothing
// Part 1 prints the accumulator right before any line runs a second time
// Part 2 swaps one jmp or nop so the program reaches the end and prints the accumulator
// Source https://adventofcode.com/2020/day/8
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Source https://nodejs.org/api/path.html#pathjoinpaths
// Source https://nodejs.org/api/console.html#consolelogdata-args
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax

const fs = require('fs');
const path = require('path');

const lines = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim().split('\n');

// Each line becomes an object with the op and the number
// Number handles the plus or minus sign on its own
const program = lines.map(function (line) {
  const [op, arg] = line.split(' ');
  return { op, arg: Number(arg) };
});

// Runs the program and returns the accumulator and whether it reached the end
// visited remembers which lines already ran so we know when it starts looping
function run(instructions) {
  let acc = 0;
  let i = 0;
  const visited = new Set();

  while (i < instructions.length) {
    if (visited.has(i)) {
      return { acc, finished: false };
    }
    visited.add(i);

    const { op, arg } = instructions[i];
    if (op === 'acc') {
      acc += arg;
      i++;
    } else if (op === 'jmp') {
      i += arg;
    } else {
      i++;
    }
  }

  return { acc, finished: true };
}

const part1 = run(program).acc;

// Try swapping each jmp or nop one at a time and run the changed copy
// map makes a new array so the original program stays the same for the next try
// The spread syntax copies the instruction with only the op changed
let part2;

for (let i = 0; i < program.length; i++) {
  if (program[i].op === 'acc') {
    continue;
  }

  const newOp = program[i].op === 'jmp' ? 'nop' : 'jmp';
  const changed = program.map((ins, j) => (j === i ? { ...ins, op: newOp } : ins));
  const result = run(changed);

  if (result.finished) {
    part2 = result.acc;
  }
}

console.log('Part 1:', part1);
console.log('Part 2:', part2);
