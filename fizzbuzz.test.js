const { test } = require("node:test");
const assert = require("node:assert/strict");
const fizzBuzz = require("./fizzbuzz");

test("should return the correct FizzBuzz sequence", () => {
  assert.deepStrictEqual(fizzBuzz(15), [
    1,
    2,
    "Fizz",
    4,
    "Buzz",
    "Fizz",
    7,
    8,
    "Fizz",
    "Buzz",
    11,
    "Fizz",
    13,
    14,
    "FizzBuzz",
  ]);
});

test("should handle the minimum valid input", () => {
  assert.deepStrictEqual(fizzBuzz(1), [1]);
});

test("should handle multiple FizzBuzz occurrences", () => {
  const result = fizzBuzz(30);

  assert.equal(result.length, 30);
  assert.equal(result[14], "FizzBuzz");
  assert.equal(result[29], "FizzBuzz");
});

test("should reject invalid inputs", () => {
  const invalidInputs = [
    0,
    -5,
    3.5,
    NaN,
    Infinity,
    "15",
    undefined,
    Number.MAX_SAFE_INTEGER + 1,
  ];

  for (const input of invalidInputs) {
    assert.throws(() => fizzBuzz(input), RangeError);
  }
});
