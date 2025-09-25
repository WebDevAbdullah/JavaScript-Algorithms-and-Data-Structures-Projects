// telephoneCheck.test.ts
import { describe, it, expect } from "vitest";
import { telephoneCheck } from "./index.js"; // adjust path as needed

describe("true cases", () => {
  it("should return a boolean", () => {
    const result = telephoneCheck("555-555-5555");
    expect(typeof result).toBe("boolean");
  });

  // Valid numbers
  const validNumbers = ["1 555-555-5555", "1 (555) 555-5555", "5555555555", "555-555-5555", "(555)555-5555", "1(555)555-5555", "1 555 555 5555", "1 456 789 4444"];

  validNumbers.forEach((num) => {
    it(`should return true for valid number: "${num}"`, () => {
      expect(telephoneCheck(num)).toBe(true);
    });
  });
});

describe("false cases", () => {
  // Invalid numbers
  const invalidNumbers = [
    "555-5555",
    "5555555",
    "1 555)555-5555",
    "123**&!!asdf#",
    "55555555",
    "(6054756961)",
    "2 (757) 622-7382",
    "0 (757) 622-7382",
    "-1 (757) 622-7382",
    "2 757 622-7382",
    "10 (757) 622-7382",
    "27576227382",
    "(275)76227382",
    "2(757)6227382",
    "2(757)622-7382",
    "555)-555-5555",
    "(555-555-5555",
    "(555)5(55?)-5555",
    "55 55-55-555-5",
    "11 555-555-5555",
  ];

  invalidNumbers.forEach((num) => {
    it(`should return false for invalid number: "${num}"`, () => {
      expect(telephoneCheck(num)).toBe(false);
    });
  });
});
