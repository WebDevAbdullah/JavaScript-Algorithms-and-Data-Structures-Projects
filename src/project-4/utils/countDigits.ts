import isDigit from "./isDigit.js";

export default function countDigits(str: string): number {
  let count = 0;
  for (const ch of str) {
    if (isDigit(ch)) {
      count++;
    }
  }
  return count;
}
