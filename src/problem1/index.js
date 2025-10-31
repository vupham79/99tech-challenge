// Task
// Provide 3 unique implementations of the following function in JavaScript.
// Input: n - any integer
// Assuming this input will always produce a result lesser than Number.MAX_SAFE_INTEGER.
// Output: return - summation to n, i.e. sum_to_n(5) === 1 + 2 + 3 + 4 + 5 === 15.

/**
 * Check if n is a positive integer
 * @param {number} n
 * @returns {boolean}
 */
function isPositiveInteger(n) {
  return n > 0 && Number.isInteger(n);
}

/**
 * Validate the input for the summation function
 * @param {number} n
 * @returns {void}
 * @throws {Error} If the input is not a positive integer
 */
function validateSummationInput(n) {
  if (!isPositiveInteger(n)) {
    throw new Error('Input must be a positive integer');
  }
}

/**
 * Summation to n using a simple for loop
 * @param {number} n
 * @returns {number}
 * @complexity Time complexity: O(n)
 * @complexity Space complexity: O(1)
 */
var sum_to_n_a = function (n) {
  validateSummationInput(n);

  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

/**
 * Summation to n using the Array.from method to create an array of numbers from 1 to n.
 * Then using the reduce method to sum the numbers.
 * @param {number} n
 * @returns {number}
 * @complexity Time complexity: O(n)
 * @complexity Space complexity: O(n)
 */
var sum_to_n_b = function (n) {
  validateSummationInput(n);

  // create an array of numbers from 1 to n, default value is undefined
  // so we use the map callback to create an array of numbers from 1 to n
  // then use the reduce method to sum the numbers
  return Array.from({ length: n }, (_, i) => i + 1).reduce(
    (acc, curr) => acc + curr,
    0
  );
};

/**
 * Summation to n using the formula for the sum of an arithmetic series
 * @param {number} n
 * @returns {number}
 * @complexity Time complexity: O(1)
 * @complexity Space complexity: O(1)
 */
var sum_to_n_c = function (n) {
  validateSummationInput(n);

  return (n * (n + 1)) / 2;
};
