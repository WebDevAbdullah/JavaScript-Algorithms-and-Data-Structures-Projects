import { CashUnit, ChangeResult, currencyUnits } from "../types/index.js";
import roundToTwo from "./roundToTwo.js";

const createCashInDrawerMap = (cashInDrawer: CashUnit[]): Map<string, number> => {
  return new Map(cashInDrawer);
};

/**
 * Calculates optimal change
 * @param changeNeeded - Amount of change to make
 * @param cashInDrawer - Available cash in drawer [currency unit, amount]
 * @returns Object with change breakdown and remaining amount
 */
export default function calculateChangeToGive(changeNeeded: number, cashInDrawer: CashUnit[]): ChangeResult {
  let remainingChange = roundToTwo(changeNeeded);
  const cashInDrawerMap = createCashInDrawerMap(cashInDrawer);
  let changeToReturn: CashUnit[] = [];

  for (const [currencyUnit, value] of currencyUnits) {
    let availableAmount = cashInDrawerMap.get(currencyUnit) || 0;
    let unitTotal = 0;

    while (remainingChange >= value && availableAmount > 0) {
      unitTotal += value;
      remainingChange = roundToTwo(remainingChange - value);
      availableAmount -= roundToTwo(value);
    }

    if (unitTotal > 0) {
      changeToReturn.push([currencyUnit, unitTotal]);
    }
  }

  return { changeToReturn, remainingChange };
}
