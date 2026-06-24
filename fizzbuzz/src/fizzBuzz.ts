
type FizzBuzzRule = {
  dividedBy: number;
  label: string;
}

/**
 * Default FizzBuzz rules: Fizz for multiples of 3, Buzz for multiples of 5
 */
const defaultRules: FizzBuzzRule[] = [
  { dividedBy: 3, label: "Fizz" },
  { dividedBy: 5, label: "Buzz" },
];

/**
 * Converts a single number to its FizzBuzz representation.
 * 
 * Applies all matching rules in order and concatenates their labels.
 * If no rules match, returns the number as a string.
 * 
 * @param value - The number to convert
 * @param rules - Array of FizzBuzz rules to apply (defaults to Fizz/Buzz rules)
 * @returns The FizzBuzz representation of the value
 * 
 * @example
 * getFizzBuzzValue(3);        // "Fizz"
 * getFizzBuzzValue(5);        // "Buzz"
 * getFizzBuzzValue(15);       // "FizzBuzz"
 * getFizzBuzzValue(2);        // "2"
 * getFizzBuzzValue(7, [{ dividedBy: 7, label: "Bazz" }]); // "Bazz"
 */
export function getFizzBuzzValue(value: number, rules = defaultRules): string {
  const result = rules
    .filter((rule) => value % rule.dividedBy === 0)
    .map((rule) => rule.label)
    .join("");

  return result || value.toString();
}


/**
 * Generates an array of FizzBuzz values from 1 to N (inclusive).
 * 
 * @param num - The maximum number (must be a positive integer)
 * @param rules - Array of FizzBuzz rules to apply (defaults to Fizz/Buzz rules)
 * @returns Array of FizzBuzz string representations
 * @throws {Error} If num is not a positive integer
 */
export function fizzBuzz(num: number, rules = defaultRules): string[] {
  if (!Number.isInteger(num) || num < 1) {
    throw new Error("Number must be a positive integer");
  }

  return Array.from({ length: num }, (_, index) =>
    getFizzBuzzValue(index + 1, rules),
  );
}