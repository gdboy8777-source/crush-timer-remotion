export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeOutBack = (t: number) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const map = (v: number, a: number, b: number, c: number, d: number, ease: (t: number) => number = (t) => t) =>
  lerp(c, d, ease(clamp((v - a) / (b - a))));

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// cheap smooth 1D noise for handheld camera, floating dust, etc.
export const noise = (x: number, seed = 0) =>
  (Math.sin(x * 1.0 + seed * 12.9898) * 0.5 +
    Math.sin(x * 2.3 + seed * 78.233) * 0.3 +
    Math.sin(x * 4.1 + seed * 37.719) * 0.2);

export const pad2 = (n: number) => String(Math.floor(n)).padStart(2, '0');
export function fmtTimer(totalSec: number) {
  const s = Math.max(0, Math.floor(totalSec));
  return `${Math.floor(s / 3600)}:${pad2((s % 3600) / 60)}:${pad2(s % 60)}`;
}
export function fmtClock(totalSec: number) {
  const s = Math.max(0, Math.floor(totalSec));
  return `${pad2(Math.floor(s / 3600) % 24)}:${pad2((s % 3600) / 60)}:${pad2(s % 60)}`;
}
export const parseClock = (c: string) => {
  const [h, m, s] = c.split(':').map(Number);
  return h * 3600 + m * 60 + s;
};
