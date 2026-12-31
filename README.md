# FizzBuzz Algorithm

Algorithmic technical assessment for Fulll — a JavaScript implementation of the classic FizzBuzz problem.

## Rules

For each number from 1 to N:

- If divisible by both 3 and 5, print **FizzBuzz**.
- If divisible by 3, print **Fizz**.
- If divisible by 5, print **Buzz**.
- Otherwise, print the number.

## Implementation

The algorithm iterates from 1 to N and uses the modulo operator to determine divisibility.

Two independent conditions build the output dynamically, avoiding a separate condition for numbers divisible by both 3 and 5.

The function returns an array of results, separating computation from display and making the algorithm reusable and testable.

## Algorithm Complexity

| Complexity                         | Value | Explanation                    |
| ---------------------------------- | ----- | ------------------------------ |
| Time                               | O(n)  | A single iteration from 1 to N |
| Space                              | O(n)  | An array containing N results  |
| Auxiliary space (excluding output) | O(1)  | Constant additional memory     |

## Technical Choices

- Modern JavaScript with CommonJS modules.
- Single-pass algorithm.
- Separation of computation and CLI execution.
- Input validation using `Number.isSafeInteger()`.
- Native Node.js testing tools.
- No external dependencies.

## Getting Started

### Prerequisites

- Node.js 24

### Run the script

```bash
node fizzbuzz.js 15
```

### Example output

```text
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

### Input Validation

N must be a positive safe integer.

Invalid or missing arguments produce an error message and a non-zero exit code.

## Testing

Run the unit tests using the native Node.js test runner:

```bash
node --test fizzbuzz.test.js
```

The four unit tests cover:

- Correct FizzBuzz sequence.
- Minimum valid input.
- Multiple FizzBuzz occurrences.
- Invalid inputs.

All four tests passed. CLI execution and error handling were also manually verified.

## Known Limitation

The algorithm stores all results in memory. Extremely large inputs may exceed the available memory.

## AI-Assisted Development

The initial implementation was written by me. ChatGPT was used as a collaborative assistant for code review, input validation improvements, test coverage and documentation.

All changes were manually reviewed and tested. No autonomous coding agent was used.

## Author

Mohamed Foued Saidane
