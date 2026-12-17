import { Arrow, Circle, Group, Line, Rect, RegularPolygon, Text } from 'react-konva';
import type { KonvaEventObject } from 'konva/lib/Node';
import type { Drawing, Token } from '../types';

type Click = ((e: KonvaEventObject<MouseEvent | TouchEvent>) => void) | undefined;

function samplePath(pts: number[], step: number) {
  const out: { x: number; y: number; ux: number; uy: number }[] = [];
  let carry = 0;
  for (let i = 0; i < pts.length - 2; i += 2) {
    const [x1, y1, x2, y2] = [pts[i], pts[i + 1], pts[i + 2], pts[i + 3]];
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (!len) continue;
    const ux = (x2 - x1) / len;
    const uy = (y2 - y1) / len;
    let t = carry;
    while (t <= len) {
      out.push({ x: x1 + ux * t, y: y1 + uy * t, ux, uy });
      t += step;
    }
    carry = t - len;
  }
  return out;
}

export function DrawingShape({ d, onClick }: { d: Drawing; onClick?: Click }) {
  const common = {
    stroke: d.color,
    strokeWidth: 3.5,
    lineCap: 'round' as const,
    lineJoin: 'round' as const,
    hitStrokeWidth: 24,
    onClick,
    onTap: onClick,
  };
  const pts = d.points;
  const n = pts.length;
  const arrowHead = { pointerLength: 14, pointerWidth: 14, fill: d.color };

  switch (d.tool) {
    case 'pen':
      return <Line points={pts} tension={0.4} {...common} />;
    case 'cut':
      return <Arrow points={pts} tension={0.35} {...arrowHead} {...common} />;
    case 'pass':
      return <Arrow points={pts} tension={0.35} dash={[12, 9]} {...arrowHead} {...common} />;
    case 'dribble': {
      const s = samplePath(pts, 9);
      if (s.length < 4) return <Arrow points={pts} {...arrowHead} {...common} />;
      const cut = s.length - 2;
      const line: number[] = [];
      for (let i = 0; i < cut; i++) {
        const o = i === 0 ? 0 : i % 2 ? 6 : -6;
        line.push(s[i].x - s[i].uy * o, s[i].y + s[i].ux * o);
      }
      line.push(s[cut].x, s[cut].y);
      return (
        <Group onClick={onClick} onTap={onClick}>
          <Line points={line} {...common} onClick={undefined} onTap={undefined} />
          <Arrow points={[s[cut].x, s[cut].y, pts[n - 2], pts[n - 1]]} {...arrowHead} {...common} onClick={undefined} onTap={undefined} />
        </Group>
      );
    }
    case 'screen': {
      const [x1, y1, x2, y2] = [pts[n - 4], pts[n - 3], pts[n - 2], pts[n - 1]];
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const px = -(y2 - y1) / len;
      const py = (x2 - x1) / len;
      return (
        <Group onClick={onClick} onTap={onClick}>
          <Line points={pts} tension={0.35} {...common} onClick={undefined} onTap={undefined} />
          <Line points={[x2 - px * 14, y2 - py * 14, x2 + px * 14, y2 + py * 14]} {...common} strokeWidth={6} onClick={undefined} onTap={undefined} />
        </Group>
      );
    }
  }
}

const TOKEN_STYLE = {
  offense: { fill: '#1d4ed8', text: '#fff' },
  defense: { fill: '#dc2626', text: '#fff' },
};

export function TokenShape({ t }: { t: Token }) {
  if (t.kind === 'ball')
    return (
      <Group>
        <Circle radius={10} fill="#f97316" stroke="#7c2d12" strokeWidth={2} shadowBlur={3} shadowOpacity={0.3} />
        <Line points={[-10, 0, 10, 0]} stroke="#7c2d12" strokeWidth={1.2} />
        <Line points={[0, -10, 0, 10]} stroke="#7c2d12" strokeWidth={1.2} />
      </Group>
    );
  if (t.kind === 'cone') return <RegularPolygon sides={3} radius={13} fill="#fb923c" stroke="#9a3412" strokeWidth={2} />;
  if (t.kind === 'coach')
    return (
      <Group>
        <Rect x={-16} y={-16} width={32} height={32} cornerRadius={6} fill="#111827" />
        <Text text="C" width={32} height={32} x={-16} y={-16} align="center" verticalAlign="middle" fontSize={16} fontStyle="bold" fill="#fff" />
      </Group>
    );
  const st = TOKEN_STYLE[t.kind];
  const fs = t.label.length > 2 ? 12 : 15;
  return (
    <Group>
      <Circle radius={18} fill={st.fill} stroke="#fff" strokeWidth={2.5} shadowBlur={4} shadowOpacity={0.35} />
      <Text text={t.label} width={36} height={36} x={-18} y={-18} align="center" verticalAlign="middle" fontSize={fs} fontStyle="bold" fill={st.text} />
    </Group>
  );
}
