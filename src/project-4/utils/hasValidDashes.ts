export default function hasValidDashes(str: string): boolean {
  let dashCount = 0;

  for (const ch of str) {
    if (ch === "-") {
      dashCount++;
    }
  }

  if (dashCount === 0) {
    return true;
  }

  if (dashCount === 1) {
    // dash must 5 characters from the end
    const dashIndex = str.indexOf("-");
    return str.length - dashIndex === 5;
  }

  if (dashCount >= 3) {
    return false;
  }

  if (dashCount === 2) {
    const firstDashIndex = str.indexOf("-");
    const secondDashIndex = str.indexOf("-", firstDashIndex + 1);

    // first dash must 9 characters from the end
    // second dash must 5 characters from the end
    return str.length - firstDashIndex === 9 && str.length - secondDashIndex === 5;
  }

  return false;
}
