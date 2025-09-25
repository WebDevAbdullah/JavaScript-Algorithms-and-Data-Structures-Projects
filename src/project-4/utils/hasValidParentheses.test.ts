import hasValidParentheses from "./hasValidParentheses.js";
import { test, expect, describe } from "vitest";

describe("hasValidParentheses function", () => {
  describe("True cases", () => {
    test('hasValidParentheses("(555) 555-5555") should return true', () => {
      expect(hasValidParentheses("(555) 555-5555")).toBe(true);
    });
    test('hasValidParentheses("1 (555) 555-5555") should return true', () => {
      expect(hasValidParentheses("1 (555) 555-5555")).toBe(true);
    });
  });

  describe("False cases", () => {
    test('hasValidParentheses("(6054756961)") should return false', () => {
      expect(hasValidParentheses("(6054756961)")).toBe(false);
    });

    test('hasValidParentheses("555) 555-5555") should return false', () => {
      expect(hasValidParentheses("555) 555-5555")).toBe(false);
    });
  });
});
