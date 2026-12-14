function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x || 1;
}

export function simplifyFraction(numerator: number, denominator: number): [number, number] {
  if (denominator === 0) return [numerator, denominator];
  const sign = denominator < 0 ? -1 : 1;
  const divisor = gcd(numerator, denominator);
  return [(sign * numerator) / divisor, (sign * denominator) / divisor];
}

export function fractionText(numerator: number, denominator: number): string {
  if (denominator === 0) return String(numerator);
  if (numerator === 0) return "0";
  if (Math.abs(numerator) % Math.abs(denominator) === 0) return String(numerator / denominator);
  const [n, d] = simplifyFraction(numerator, denominator);
  return `${n}/${d}`;
}

/** Accept equivalent fractions and decimals such as 0.50 and 0.5. */
export function answersMatch(expected: string, given: string): boolean {
  const left = normalize(expected);
  const right = normalize(given);
  if (left === right) return true;
  const leftNumber = asNumber(left);
  const rightNumber = asNumber(right);
  if (leftNumber === null || rightNumber === null) return false;
  return Math.abs(leftNumber - rightNumber) < 1e-9;
}

function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, "").replace(/−/g, "-");
}

function asNumber(value: string): number | null {
  if (/^-?\d+\/-?\d+$/.test(value)) {
    const [numerator, denominator] = value.split("/").map(Number);
    if (!denominator) return null;
    return numerator / denominator;
  }
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value);
  return null;
}
