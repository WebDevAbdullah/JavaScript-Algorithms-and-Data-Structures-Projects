import isDigitCountValid from "./isDigitCountValid.js";
import { test, expect, describe } from "vitest";

describe("isDigitCountValid function", () => {
  describe("True cases", () => {
    test('isDigitCountValid("555-555-5555") should return true', () => {
      expect(isDigitCountValid("555-555-5555")).toBe(true);
    });
    test('isDigitCountValid("(555) 555-5555") should return true', () => {
      expect(isDigitCountValid("(555) 555-5555")).toBe(true);
    });
    test('isDigitCountValid("1 555 555 5555") should return true', () => {
      expect(isDigitCountValid("1 555 555 5555")).toBe(true);
    });
    test('isDigitCountValid("1234567890") should return true', () => {
      expect(isDigitCountValid("1234567890")).toBe(true);
    });
  });

  describe("False cases", () => {
    test('isDigitCountValid("555-5555") should return false', () => {
      expect(isDigitCountValid("555-5555")).toBe(false);
    });
  });
});
