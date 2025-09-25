import isDigit from "./isDigit.js";

export default function hasValidChars(str: string): boolean {
  for (const ch of str) {
    if (!isDigit(ch) && ch !== " " && ch !== "-" && ch !== "(" && ch !== ")") {
      return false;
    }
  }

  return true;
}
