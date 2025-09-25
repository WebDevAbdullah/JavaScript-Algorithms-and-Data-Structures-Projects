import { CashInDrawer } from "../types/index.js";
import roundToTwo from "./roundToTwo.js";

/**
 * Calculates the total amount of money you have.
 * @param cashInDrawer - Array of [currency unit, amount]
 * @returns Total cash amount, rounded to two decimal places.
 */
export default function calculateTotalCash(cashInDrawer: CashInDrawer): number {
  let total = 0;
  for (let i = 0; i < cashInDrawer.length; i++) {
    total += cashInDrawer[i][1];
  }

  return roundToTwo(total);
}
