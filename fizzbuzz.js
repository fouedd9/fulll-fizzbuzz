const fizzBuzz = (n) => {
  if (!Number.isSafeInteger(n) || n <= 0) {
    throw new RangeError("N must be a positive safe integer.");
  }

  const result = [];

  for (let i = 1; i <= n; i++) {
    let output = "";

    if (i % 3 === 0) output += "Fizz";
    if (i % 5 === 0) output += "Buzz";

    result.push(output || i);
  }

  return result;
};

// Execute the CLI only when the script is run directly.
if (require.main === module) {
  const n = Number(process.argv[2]);

  try {
    fizzBuzz(n).forEach((value) => console.log(value));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = fizzBuzz;
