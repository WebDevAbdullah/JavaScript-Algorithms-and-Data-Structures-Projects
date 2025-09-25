import hasValidDashes from "./hasValidDashes.js";
import { test, expect, describe } from "vitest";

describe("hasValidDashes function", () => {
  describe("True cases", () => {
    test('hasValidDashes("555-555-5555") should return true', () => {
      expect(hasValidDashes("555-555-5555")).toBe(true);
    });

    test('hasValidDashes("5555555555") should return true', () => {
      expect(hasValidDashes("5555555555")).toBe(true);
    });

    test('hasValidDashes("(555)555-5555") should return true', () => {
      expect(hasValidDashes("(555)555-5555")).toBe(true);
    });
  });

  describe("False cases", () => {
    test('hasValidDashes("555-555-55555") should return false', () => {
      expect(hasValidDashes("555-555-55555")).toBe(false);
    });

    test('hasValidDashes("555-55-5555") should return false', () => {
      expect(hasValidDashes("555-55-5555")).toBe(false);
    });

    test('hasValidDashes("555-555-555-5555") should return false', () => {
      expect(hasValidDashes("555-555-555-5555")).toBe(false);
    });
  });
});
