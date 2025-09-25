export default function hasValidParentheses(str: string): boolean {
  const open = str.indexOf("(");
  const close = str.indexOf(")");

  // No parentheses is valid
  if (open === -1 && close === -1) {
    return true;
  }

  // If one exists then, it's invalid
  if (open === -1 || close === -1) {
    return false;
  }

  // Opening parenthesis must come before closing
  if (open > close) {
    return false;
  }

  const digitsBetween = close - open - 1;

  // Should have exactly 3 digits between parentheses
  return digitsBetween === 3;
}
