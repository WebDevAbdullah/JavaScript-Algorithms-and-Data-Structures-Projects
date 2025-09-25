import roundToTwo from "./roundToTwo.js";
export default function calculateChangeNeeded(price: number, cash: number): number {
  return roundToTwo(cash - price);
}
