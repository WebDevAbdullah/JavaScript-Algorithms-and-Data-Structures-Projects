/**
 * Represents a cash unit as [currency unit, amount]
 * @example ["QUARTER", 0.25] - A single quarter
 * @example ["ONE", 1] - A single dollar bill
 */
export type CashUnit = [string, number];

// Array of cash units in the drawer
export type CashInDrawer = CashUnit[];

/**
 * Result returned by the main checkCashRegister function
 */
export interface CashRegisterResult {
  status: string;
  /** Array of change to be given back to customer */
  change: CashUnit[];
}

/**
 * Result returned by calculateChangeToGive function
 */
export interface ChangeResult {
  /** Array of individual cash units to return as change */
  changeToReturn: CashUnit[];
  /** Amount that couldn't be made due to insufficient cash in drawer */
  remainingChange: number;
}

export const currencyUnits: CashInDrawer = [
  ["ONE HUNDRED", 100],
  ["TWENTY", 20],
  ["TEN", 10],
  ["FIVE", 5],
  ["ONE", 1],
  ["QUARTER", 0.25],
  ["DIME", 0.1],
  ["NICKEL", 0.05],
  ["PENNY", 0.01],
] as const;
