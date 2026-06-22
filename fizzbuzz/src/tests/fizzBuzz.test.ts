import { describe, expect, it } from "vitest";
import { fizzBuzz, getFizzBuzzValue } from "../fizzbuzz";

describe("getFizzBuzzValue", () => {
  it("returns Fizz for multiples of 3", () => {
    expect(getFizzBuzzValue(3)).toBe("Fizz");
  });

  it("returns Buzz for multiples of 5", () => {
    expect(getFizzBuzzValue(5)).toBe("Buzz");
  });

  it("returns FizzBuzz for multiples of 3 and 5", () => {
    expect(getFizzBuzzValue(15)).toBe("FizzBuzz");
  });

  it("returns the number as string when no rule matches", () => {
    expect(getFizzBuzzValue(2)).toBe("2");
  });

  it("supports custom rules", () => {
    expect(getFizzBuzzValue(7, [{ dividedBy: 7, label: "Bazz" }])).toBe("Bazz");
  });
});

describe("fizzBuzz", () => {
  it("generates values from 1 to max", () => {
    expect(fizzBuzz(5)).toEqual(["1", "2", "Fizz", "4", "Buzz"]);
  });

  it("throws for invalid number", () => {
    expect(() => fizzBuzz(0)).toThrow("Number must be a positive integer");
  });
});