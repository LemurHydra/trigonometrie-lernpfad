/* Kleine Mathe-Helfer für Geometrie, Dreiecke und Wellen. */

export const DEG = 180 / Math.PI;
export const RAD = Math.PI / 180;

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** Zahl im deutschen Format, z. B. 3,14 */
export function fmt(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '–';
  const rounded = Number(value.toFixed(digits));
  const safe = Object.is(rounded, -0) ? 0 : rounded;
  return safe.toFixed(digits).replace('.', ',');
}

/** Winkel mit Gradzeichen */
export function fmtAngle(value: number, digits = 1): string {
  return `${fmt(value, digits)}°`;
}

/** Zahl mit Vorzeichen, z. B. −0,5 oder +1,0 */
export function fmtSigned(value: number, digits = 1): string {
  const text = fmt(value, digits);
  return value < 0 ? `−${text.replace('-', '')}` : `+${text}`;
}

/** Bogenmaß als Vielfaches von π, z. B. 120° → 2π/3 */
export function piFraction(deg: number): string {
  if (!Number.isFinite(deg)) return '–';
  const sign = deg < 0 ? '−' : '';
  const abs = Math.abs(deg);
  if (Math.abs(abs - Math.round(abs)) > 1e-9) {
    return `${sign}${fmt(abs * Math.PI, 2)}`;
  }
  const whole = Math.round(abs);
  if (whole === 0) return '0';
  const divisor = gcd(whole, 180);
  const p = whole / divisor;
  const q = 180 / divisor;
  if (q === 1) return `${sign}${p === 1 ? '' : p}π`;
  return `${sign}${p === 1 ? '' : p}π/${q}`;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** Punkt auf einem Kreis im SVG-Koordinatensystem (y zeigt nach unten). */
export function polar(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number,
): [number, number] {
  const a = angleDeg * RAD;
  return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
}

/** Pfad entlang eines Kreisbogens, von a0 bis a1 (Grad, mathematisch). */
export function arcPath(
  cx: number,
  cy: number,
  r: number,
  a0: number,
  a1: number,
): string {
  const steps = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 2));
  let path = '';
  for (let i = 0; i <= steps; i += 1) {
    const angle = a0 + ((a1 - a0) * i) / steps;
    const [x, y] = polar(cx, cy, r, angle);
    path += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  return path.trim();
}

/** Punkte eines regelmäßigen Vielecks als SVG-Polygon. */
export function polygonPoints(
  cx: number,
  cy: number,
  r: number,
  n: number,
  startDeg = -90,
): string {
  const points: string[] = [];
  for (let i = 0; i < n; i += 1) {
    const [x, y] = polar(cx, cy, r, startDeg + (360 / n) * i);
    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return points.join(' ');
}

/* ----------------------------- Dreiecke ----------------------------- */

export type Triangle = {
  a: number;
  b: number;
  c: number;
  A: number;
  B: number;
  C: number;
  area: number;
};

const valid = (value: number) => Number.isFinite(value) && value > 0;

export function perimeter(t: Triangle): number {
  return t.a + t.b + t.c;
}

/** Drei Seiten gegeben. */
export function solveSSS(a: number, b: number, c: number): Triangle | null {
  if (!valid(a) || !valid(b) || !valid(c)) return null;
  if (a + b <= c || b + c <= a || c + a <= b) return null;
  const A = Math.acos(clamp((b * b + c * c - a * a) / (2 * b * c), -1, 1)) * DEG;
  const B = Math.acos(clamp((a * a + c * c - b * b) / (2 * a * c), -1, 1)) * DEG;
  const C = 180 - A - B;
  if (C <= 0) return null;
  const area = 0.5 * b * c * Math.sin(A * RAD);
  return { a, b, c, A, B, C, area };
}

/** Zwei Seiten und der eingeschlossene Winkel (SWS): α liegt zwischen b und c. */
export function solveSAS(b: number, c: number, alpha: number): Triangle | null {
  if (!valid(b) || !valid(c) || !(alpha > 0) || alpha >= 180) return null;
  const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(alpha * RAD));
  if (!valid(a)) return null;
  return solveSSS(a, b, c);
}

/** Zwei Winkel und die Seite c gegenüber von γ (WSW). */
export function solveWSW(alpha: number, beta: number, c: number): Triangle | null {
  if (!valid(c) || !(alpha > 0) || !(beta > 0)) return null;
  const gamma = 180 - alpha - beta;
  if (gamma <= 0) return null;
  const a = (c * Math.sin(alpha * RAD)) / Math.sin(gamma * RAD);
  const b = (c * Math.sin(beta * RAD)) / Math.sin(gamma * RAD);
  if (!valid(a) || !valid(b)) return null;
  return {
    a,
    b,
    c,
    A: alpha,
    B: beta,
    C: gamma,
    area: 0.5 * a * b * Math.sin(gamma * RAD),
  };
}

/** Zwei Seiten und der Winkel gegenüber von a (SSW) – kann 0, 1 oder 2 Lösungen haben. */
export function solveSSA(a: number, b: number, alpha: number): Triangle[] {
  if (!valid(a) || !valid(b) || !(alpha > 0) || alpha >= 180) return [];
  const sinBeta = (b * Math.sin(alpha * RAD)) / a;
  if (sinBeta > 1 + 1e-12) return [];

  if (sinBeta >= 1 - 1e-12) {
    const beta = 90;
    const gamma = 180 - alpha - beta;
    if (gamma <= 0) return [];
    const c = (a * Math.sin(gamma * RAD)) / Math.sin(alpha * RAD);
    if (!valid(c)) return [];
    return [
      {
        a,
        b,
        c,
        A: alpha,
        B: beta,
        C: gamma,
        area: 0.5 * a * b * Math.sin(gamma * RAD),
      },
    ];
  }

  const beta1 = Math.asin(sinBeta) * DEG;
  const beta2 = 180 - beta1;
  const solutions: Triangle[] = [];

  for (const beta of [beta1, beta2]) {
    const gamma = 180 - alpha - beta;
    if (gamma <= 1e-9) continue;
    const c = (a * Math.sin(gamma * RAD)) / Math.sin(alpha * RAD);
    if (!valid(c)) continue;
    if (solutions.some((t) => Math.abs(t.B - beta) < 1e-6)) continue;
    solutions.push({
      a,
      b,
      c,
      A: alpha,
      B: beta,
      C: gamma,
      area: 0.5 * a * b * Math.sin(gamma * RAD),
    });
  }

  return solutions;
}
