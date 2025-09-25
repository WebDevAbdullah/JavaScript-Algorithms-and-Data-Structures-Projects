import calculateChangeNeeded from "./calculateChangeNeeded.js";
import { describe, it, expect } from "vitest";

describe("calculateChangeNeeded function", () => {
  it("should calculate simple change correctly", () => {
    const result = calculateChangeNeeded(0.1, 0.3);
    expect(typeof result).toBe("number");
    expect(result).toBe(0.2);
  });

  it("should handle no change needed", () => {
    const result = calculateChangeNeeded(20, 20);
    expect(result).toBe(0);
  });

  it("should calculate larger change amounts", () => {
    const result = calculateChangeNeeded(15.75, 50);
    expect(result).toBe(34.25);
  });

  it("should handle decimal cents correctly", () => {
    const result = calculateChangeNeeded(12.34, 15.67);
    expect(result).toBe(3.33);
  });
});
