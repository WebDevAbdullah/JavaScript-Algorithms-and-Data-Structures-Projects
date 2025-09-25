/**
 * Decides the status of the cash register based on the change needed and the total cash in the drawer.
 * @param changeNeeded - The amount of change needed.
 * @param totalCashInDrawer - The total cash available in the drawer.
 * @returns The status of the cash register.
 */
export default function decideStatus(changeNeeded: number, totalCashInDrawer: number): string {
  if (totalCashInDrawer < changeNeeded) {
    return "INSUFFICIENT_FUNDS";
  } else if (totalCashInDrawer === changeNeeded) {
    return "CLOSED";
  } else {
    return "OPEN";
  }
}
