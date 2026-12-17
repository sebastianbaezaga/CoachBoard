import { Circle, Group, Line, Rect } from 'react-konva';
import type { CourtType } from '../types';
import { getGeometry, MARGIN } from '../geometry';

type P = [number, number];
const FLOOR_OUT = '#d4b183';
const FLOOR_IN = '#f3e2c4';
const KEY = '#e3a878';
const LINE = '#3b2a1a';

const arc = (cx: number, cy: number, r: number, a0: number, a1: number, steps = 48): P[] => {
  const out: P[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = ((a0 + ((a1 - a0) * i) / steps) * Math.PI) / 180;
    out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return out;
};

interface Shape {
  pts: P[];
  closed?: boolean;
  fill?: string;
  dash?: number[];
  width?: number;
}

/** Media cancha FIBA en metros: x = profundidad desde la línea de fondo, y = ancho (0..15). */
function halfCourtShapes(): Shape[] {
  return [
    { pts: [[0, 5.05], [5.8, 5.05], [5.8, 9.95], [0, 9.95]], closed: true, fill: KEY },
    { pts: arc(5.8, 7.5, 1.8, -90, 90) },
    { pts: arc(5.8, 7.5, 1.8, 90, 270), dash: [8, 8] },
    { pts: [[0, 0.9], [2.99, 0.9], ...arc(1.575, 7.5, 6.75, -77.9, 77.9, 80), [2.99, 14.1], [0, 14.1]] },
    { pts: arc(1.575, 7.5, 1.25, -90, 90, 24) },
    { pts: [[1.2, 6.6], [1.2, 8.4]], width: 5 },
    { pts: arc(1.575, 7.5, 0.225, 0, 360, 24), closed: true, width: 3 },
  ];
}

function renderShapes(shapes: Shape[], T: (x: number, y: number) => P, key: string) {
  return shapes.map((s, i) => (
    <Line
      key={`${key}-${i}`}
      points={s.pts.flatMap(([x, y]) => T(x, y))}
      closed={s.closed}
      fill={s.fill}
      stroke={LINE}
      strokeWidth={s.width ?? 2.5}
      dash={s.dash}
      lineJoin="round"
    />
  ));
}

export function Court({ type }: { type: CourtType }) {
  const g = getGeometry(type);
  const m = g.ppm;

  if (type === 'blank') {
    const dots = [];
    for (let x = 40; x < g.W; x += 40) for (let y = 40; y < g.H; y += 40) dots.push(<Circle key={`${x}-${y}`} x={x} y={y} radius={1.3} fill="#cbd5e1" />);
    return (
      <Group listening={false}>
        <Rect width={g.W} height={g.H} fill="#ffffff" />
        {dots}
      </Group>
    );
  }

  if (type === 'full') {
    const L = (x: number, y: number): P => [(x + MARGIN) * m, (y + MARGIN) * m];
    const R = (x: number, y: number): P => [(28 - x + MARGIN) * m, (y + MARGIN) * m];
    return (
      <Group listening={false}>
        <Rect width={g.W} height={g.H} fill={FLOOR_OUT} />
        <Rect x={MARGIN * m} y={MARGIN * m} width={28 * m} height={15 * m} fill={FLOOR_IN} stroke={LINE} strokeWidth={3} />
        <Line points={[...L(14, 0), ...L(14, 15)]} stroke={LINE} strokeWidth={2.5} />
        <Circle x={(14 + MARGIN) * m} y={(7.5 + MARGIN) * m} radius={1.8 * m} stroke={LINE} strokeWidth={2.5} fill={KEY} />
        {renderShapes(halfCourtShapes(), L, 'l')}
        {renderShapes(halfCourtShapes(), R, 'r')}
      </Group>
    );
  }

  // Media cancha (3x3 FIBA: 15 x 11 m) con el aro arriba
  const H = (x: number, y: number): P => [(y + MARGIN) * m, (x + MARGIN) * m];
  return (
    <Group listening={false}>
      <Rect width={g.W} height={g.H} fill={FLOOR_OUT} />
      <Rect x={MARGIN * m} y={MARGIN * m} width={15 * m} height={11 * m} fill={FLOOR_IN} stroke={LINE} strokeWidth={3} />
      {renderShapes(halfCourtShapes(), H, 'h')}
    </Group>
  );
}
