function isAlphanumeric(char: string): boolean {
  return (char >= "a" && char <= "z") || (char >= "A" && char <= "Z") || (char >= "0" && char <= "9");
}

function removeNonAlphanumeric(str: string): string {
  let result = "";
  for (let char of str) {
    if (isAlphanumeric(char)) {
      result += char;
    }
  }
  return result;
}

export function palindrome(str: string): boolean {
  str = removeNonAlphanumeric(str.toLowerCase());
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}
