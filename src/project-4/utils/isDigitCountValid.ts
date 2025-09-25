import countDigits from "./countDigits.js";

export default function isDigitCountValid(str: string): boolean {
  const digits = countDigits(str);
  if (digits === 10) {
    return true;
  }

  if (digits === 11 && str.trim().startsWith("1")) {
    return true;
  }

  return false;
}
