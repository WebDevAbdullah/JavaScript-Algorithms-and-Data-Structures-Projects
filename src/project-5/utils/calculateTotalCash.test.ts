import calculateTotalCash from "./calculateTotalCash.js";
import { describe, it, expect } from "vitest";
import { CashInDrawer } from "../types/index.js";

describe("calculateTotalCash function", () => {
  it("should return a number", () => {
    const drawer: CashInDrawer = [
      ["PENNY", 1.01],
      ["NICKEL", 2.05],
    ];
    const result = calculateTotalCash(drawer);
    expect(typeof result).toBe("number");
  });

  it("should calculate total from typical cash drawer", () => {
    const drawer: CashInDrawer = [
      ["PENNY", 1.01],
      ["NICKEL", 2.05],
      ["DIME", 3.1],
      ["QUARTER", 4.25],
      ["ONE", 90],
      ["FIVE", 55],
      ["TEN", 20],
      ["TWENTY", 60],
      ["ONE HUNDRED", 100],
    ];
    const result = calculateTotalCash(drawer);
    expect(result).toBe(335.41);
  });

  it("should handle empty cash drawer", () => {
    const drawer: CashInDrawer = [];
    const result = calculateTotalCash(drawer);
    expect(result).toBe(0);
  });

  it("should handle drawer with zero amounts", () => {
    const drawer: CashInDrawer = [
      ["PENNY", 0],
      ["NICKEL", 0],
      ["DIME", 0],
      ["QUARTER", 0],
      ["ONE", 1],
      ["FIVE", 0],
      ["TEN", 0],
      ["TWENTY", 0],
      ["ONE HUNDRED", 0],
    ];
    const result = calculateTotalCash(drawer);
    expect(result).toBe(1);
  });

  it("should handle single denomination drawer", () => {
    const drawer: CashInDrawer = [["QUARTER", 4.25]];
    const result = calculateTotalCash(drawer);
    expect(result).toBe(4.25);
  });
});
