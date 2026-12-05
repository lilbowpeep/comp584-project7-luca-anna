// Day 4 Passport Processing
// Passports are split up by blank lines and each field is a key and value with a colon between them
// Part 1 a passport is valid if it has all 7 required fields and cid is optional
// Part 2 every field also has to follow its own rule
// Source https://adventofcode.com/2020/day/4
// Source https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Source https://nodejs.org/api/path.html#pathjoinpaths
// Source https://nodejs.org/api/console.html#consolelogdata-args
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test
// Source https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice

const fs = require('fs');
const path = require('path');

const text = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim();

// Splitting on a blank line gives one block of text per passport
// Each block splits on any space or new line and then each field splits on the colon
// Object.fromEntries turns the list of key and value pairs into an object
const passports = text.split('\n\n').map(function (block) {
  const pairs = block.split(/\s+/).map((field) => field.split(':'));
  return Object.fromEntries(pairs);
});

const required = ['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid'];

// every is only true when all the required fields are in the passport
function hasRequiredFields(p) {
  return required.every((field) => field in p);
}

// Checks that a year is 4 digits and between min and max
function yearBetween(value, min, max) {
  return /^\d{4}$/.test(value) && Number(value) >= min && Number(value) <= max;
}

function fieldsAreValid(p) {
  // The last 2 characters of height are the unit and everything before them is the number
  const unit = p.hgt.slice(-2);
  const height = Number(p.hgt.slice(0, -2));
  const heightOk = (unit === 'cm' && height >= 150 && height <= 193) || (unit === 'in' && height >= 59 && height <= 76);

  // hcl has to be a hash followed by 6 characters from 0 to 9 or a to f
  // pid has to be exactly 9 digits
  return (
    yearBetween(p.byr, 1920, 2002) &&
    yearBetween(p.iyr, 2010, 2020) &&
    yearBetween(p.eyr, 2020, 2030) &&
    heightOk &&
    /^#[0-9a-f]{6}$/.test(p.hcl) &&
    ['amb', 'blu', 'brn', 'gry', 'grn', 'hzl', 'oth'].includes(p.ecl) &&
    /^\d{9}$/.test(p.pid)
  );
}

// Part 2 checks the fields exist first so we never read a missing field
const part1 = passports.filter(hasRequiredFields).length;
const part2 = passports.filter((p) => hasRequiredFields(p) && fieldsAreValid(p)).length;

console.log('Part 1:', part1);
console.log('Part 2:', part2);
