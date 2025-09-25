import calculateChangeNeeded from "./utils/calculateChangeNeeded.js";
import calculateTotalCash from "./utils/calculateTotalCash.js";
import decideStatus from "./utils/decideStatus.js";
import calculateChangeToGive from "./utils/calculateChangeToGive.js";
import { CashInDrawer, CashRegisterResult } from "./types/index.js";

// interface CashRegisterResult {
//   status: string;
//   change: CashUnit[];
// }

/**
 * Function to check the cash register status and calculate change.
 * @param price - The purchase price.
 * @param cash - The cash given by the customer.
 * @param cashInDrawer - The cash in drawer represented as an array of currency types and their available amounts.
 * @returns An object with the status of the cash register and the change to be given.
 */
export function checkCashRegister(price: number, cash: number, cashInDrawer: CashInDrawer): CashRegisterResult {
  const changeNeeded = calculateChangeNeeded(price, cash);
  const totalCashInDrawer = calculateTotalCash(cashInDrawer);
  const status = decideStatus(changeNeeded, totalCashInDrawer);
  const { changeToReturn, remainingChange } = calculateChangeToGive(changeNeeded, cashInDrawer);

  if (status === "INSUFFICIENT_FUNDS" || remainingChange > 0) {
    return { status: "INSUFFICIENT_FUNDS", change: [] };
  }

  if (status === "CLOSED") {
    return { status: "CLOSED", change: cashInDrawer };
  }

  return { status, change: changeToReturn };
}
