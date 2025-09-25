import hasValidChars from "./hasValidChars.js";
import { test, expect, describe } from "vitest";

describe("hasValidChars function", () => {
  describe("True cases", () => {
    test('hasValidChars("555-555-5555") should return true', () => {
      expect(hasValidChars("555-555-5555")).toBe(true);
    });
    test('hasValidChars("(555) 555-5555") should return true', () => {
      expect(hasValidChars("(555) 555-5555")).toBe(true);
    });

    test('hasValidChars("555 555 5555") should return true', () => {
      expect(hasValidChars("555 555 5555")).toBe(true);
    });

    test('hasValidChars("5555555555") should return true', () => {
      expect(hasValidChars("5555555555")).toBe(true);
    });
  });

  describe("False cases", () => {
    test('hasValidChars("$555-55-5555$") should return false', () => {
      expect(hasValidChars("$555-55-5555$")).toBe(false);
    });

    test('hasValidChars("555-55-5555A") should return false', () => {
      expect(hasValidChars("555-55-5555A")).toBe(false);
    });
  });
});
