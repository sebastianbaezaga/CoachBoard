import type { CourtType } from './types';

export const MARGIN = 1; // metros de borde alrededor de la cancha

export interface Geometry {
  W: number; // ancho virtual (px)
  H: number; // alto virtual (px)
  ppm: number; // píxeles por metro
  basket: { x: number; y: number }; // aro principal
  dir: { x: number; y: number }; // dirección desde el aro hacia la cancha
}

export function getGeometry(court: CourtType): Geometry {
  if (court === 'full') {
    const ppm = 1200 / (28 + MARGIN * 2);
    return {
      W: 1200,
      H: (15 + MARGIN * 2) * ppm,
      ppm,
      basket: { x: (MARGIN + 1.575) * ppm, y: (MARGIN + 7.5) * ppm },
      dir: { x: 1, y: 0 },
    };
  }
  if (court === 'half') {
    const ppm = 1200 / (15 + MARGIN * 2);
    return {
      W: 1200,
      H: (11 + MARGIN * 2) * ppm,
      ppm,
      basket: { x: (MARGIN + 7.5) * ppm, y: (MARGIN + 1.575) * ppm },
      dir: { x: 0, y: 1 },
    };
  }
  return { W: 1200, H: 720, ppm: 40, basket: { x: 600, y: 110 }, dir: { x: 0, y: 1 } };
}

/** Punto a `r` metros del aro, con ángulo en grados respecto a la dirección hacia la cancha. */
export function polar(court: CourtType, r: number, angleDeg: number) {
  const g = getGeometry(court);
  const base = Math.atan2(g.dir.y, g.dir.x) + (angleDeg * Math.PI) / 180;
  return { x: g.basket.x + Math.cos(base) * r * g.ppm, y: g.basket.y + Math.sin(base) * r * g.ppm };
}

export function presetPositions(court: CourtType, n: 3 | 5) {
  const angles = n === 5 ? [-75, -38, 0, 38, 75] : [-55, 0, 55];
  return {
    offense: angles.map((a) => polar(court, 7.4, a)),
    defense: angles.map((a) => polar(court, 5.8, a)),
    ball: polar(court, 7.4 + 0.55, 0),
  };
}

/** Simplificación Ramer–Douglas–Peucker para suavizar trazos. */
export function simplify(flat: number[], eps: number): number[] {
  const pts: [number, number][] = [];
  for (let i = 0; i < flat.length; i += 2) pts.push([flat[i], flat[i + 1]]);
  if (pts.length < 3) return flat;
  return rdp(pts, eps).flat();
}

function rdp(pts: [number, number][], eps: number): [number, number][] {
  const a = pts[0];
  const b = pts[pts.length - 1];
  let dmax = 0;
  let idx = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = perpDist(pts[i], a, b);
    if (d > dmax) {
      dmax = d;
      idx = i;
    }
  }
  if (dmax > eps) {
    const l = rdp(pts.slice(0, idx + 1), eps);
    const r = rdp(pts.slice(idx), eps);
    return [...l.slice(0, -1), ...r];
  }
  return [a, b];
}

function perpDist(p: [number, number], a: [number, number], b: [number, number]) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  if (!len) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  return Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / len;
}

export function pathLength(flat: number[]) {
  let l = 0;
  for (let i = 0; i < flat.length - 2; i += 2) l += Math.hypot(flat[i + 2] - flat[i], flat[i + 3] - flat[i + 1]);
  return l;
}

export const uid = () => Math.random().toString(36).slice(2, 10);
