import { describe, it, expect } from "vitest";
import calculateChangeToGive from "./calculateChangeToGive.js";
import { CashUnit } from "../types/index.js";

describe("calculateChangeToGive function", () => {
  it("should give exact change with quarters", () => {
    const drawer: CashUnit[] = [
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
    const { changeToReturn, remainingChange } = calculateChangeToGive(0.5, drawer);

    expect(changeToReturn).toEqual([["QUARTER", 0.5]]);
    expect(remainingChange).toBe(0);
  });

  it("should handle insufficient funds scenario", () => {
    const drawer: CashUnit[] = [
      ["PENNY", 0.01],
      ["NICKEL", 0],
      ["DIME", 0],
      ["QUARTER", 0],
      ["ONE", 1],
      ["FIVE", 0],
      ["TEN", 0],
      ["TWENTY", 0],
      ["ONE HUNDRED", 0],
    ];
    const { changeToReturn, remainingChange } = calculateChangeToGive(0.5, drawer);

    expect(changeToReturn).toEqual([["PENNY", 0.01]]);
    expect(remainingChange).toBe(0.49);
  });

  it("should give change using multiple denominations", () => {
    const drawer: CashUnit[] = [
      ["PENNY", 0.04],
      ["NICKEL", 0.15],
      ["DIME", 0.3],
      ["QUARTER", 0.75],
      ["ONE", 3],
      ["FIVE", 10],
      ["TEN", 20],
      ["TWENTY", 40],
      ["ONE HUNDRED", 100],
    ];
    const { changeToReturn, remainingChange } = calculateChangeToGive(3.67, drawer);

    expect(changeToReturn).toEqual([
      ["ONE", 3],
      ["QUARTER", 0.5],
      ["DIME", 0.1],
      ["NICKEL", 0.05],
      ["PENNY", 0.02],
    ]);
    expect(remainingChange).toBeCloseTo(0);
  });

  it("should handle empty drawer", () => {
    const drawer: CashUnit[] = [];
    const { changeToReturn, remainingChange } = calculateChangeToGive(1.25, drawer);

    expect(changeToReturn).toEqual([]);
    expect(remainingChange).toBe(1.25);
  });

  it("should handle exact match with single denomination", () => {
    const drawer: CashUnit[] = [["ONE", 5]];
    const { changeToReturn, remainingChange } = calculateChangeToGive(3, drawer);

    expect(changeToReturn).toEqual([["ONE", 3]]);
    expect(remainingChange).toBe(0);
  });
});
