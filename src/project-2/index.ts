const romanValues = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
const romanSymbols = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];

export function convertToRoman(num: number): string {
  if (num <= 0 || num >= 4000) {
    throw new Error("Input must be between 1 and 3999");
  }

  let result = "";

  for (let i = 0; i < romanValues.length; i++) {
    while (num >= romanValues[i]) {
      result += romanSymbols[i];
      num -= romanValues[i];
    }
  }

  return result;
}
