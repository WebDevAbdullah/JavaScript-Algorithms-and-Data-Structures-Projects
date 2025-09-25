function isAlphabeticCharacter(char: string): boolean {
  const code = char.charCodeAt(0);
  const isUppercase = code >= 65 && code <= 90; // A-Z
  const isLowercase = code >= 97 && code <= 122; // a-z
  return isUppercase || isLowercase;
}

function shiftCharacter(code: number, shift: number): string {
  if (code + shift > 90) {
    const overflowAmount = code + shift - 90;
    return String.fromCharCode(65 + overflowAmount - 1);
  } else {
    return String.fromCharCode(code + shift);
  }
}

function caesarsCipherEncrypt(text: string, shift: number): string {
  text = text.toUpperCase();
  let encryptedText = "";

  for (let i = 0; i < text.length; i++) {
    let char = text[i];

    if (isAlphabeticCharacter(char)) {
      char = shiftCharacter(text.charCodeAt(i), shift);
    }

    encryptedText += char;
  }
  return encryptedText;
}

export function rot13(text: string): string {
  return caesarsCipherEncrypt(text, 13);
}
