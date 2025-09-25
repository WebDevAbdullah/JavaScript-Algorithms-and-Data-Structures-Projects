import isValidChars from "./utils/hasValidChars.js";
import isDigitCountValid from "./utils/isDigitCountValid.js";
import hasValidDashes from "./utils/hasValidDashes.js";
import hasParenthesesValid from "./utils/hasValidParentheses.js";

export function telephoneCheck(str: string): boolean {
  return isValidChars(str) && isDigitCountValid(str) && hasParenthesesValid(str) && hasValidDashes(str);
}
