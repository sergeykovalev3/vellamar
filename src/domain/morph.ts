import type { ShapeId } from './design';
import { outline } from './geometry';

type Point = [number, number];

// evenly spread, plus the directions of the L-shape's inner corners so none gets cut off
const ANGLES = [
  ...Array.from({ length: 240 }, (_, index) => (index / 240) * Math.PI * 2),
  Math.atan(0.2),
  Math.atan(5),
].sort((a, b) => a - b);

function arc(cx: number, cy: number, rx: number, ry: number, from: number, to: number): Point[] {
  return Array.from({ length: 25 }, (_, index) => {
    const angle = from + ((to - from) * index) / 24;
    return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)];
  });
}

function polygon(shape: ShapeId, w: number, h: number): Point[] {
  const x = w / 2;
  const y = h / 2;
  const q = Math.PI / 2;
  if (shape === 'oval') {
    return Array.from({ length: 120 }, (_, index) => {
      const angle = (index / 120) * 4 * q;
      return [x * Math.cos(angle), y * Math.sin(angle)];
    });
  }
  if (shape === 'roman') return [[-x, -y], ...arc(x - y, 0, y, y, -q, q), [-x, y]];
  if (shape === 'lshape') {
    return [[-x, -y], [x, -y], [x, y * 0.2], [x - w * 0.4, y * 0.2], [x - w * 0.4, y], [-x, y]];
  }
  if (shape === 'rectangle') return [[-x, -y], [x, -y], [x, y], [-x, y]];
  const r = Math.min(w, h) * 0.22;
  return [
    ...arc(x - r, -y + r, r, r, -q, 0),
    ...arc(x - r, y - r, r, r, 0, q),
    ...arc(-x + r, y - r, r, r, q, 2 * q),
    ...arc(-x + r, -y + r, r, r, 2 * q, 3 * q),
  ];
}

/** Where rays from the centre meet the outline. Every shape is sampled alike, so they can blend. */
function radial(shape: ShapeId, w: number, h: number): Point[] {
  const corners = polygon(shape, w, h);
  return ANGLES.map((angle) => {
    const dx = Math.cos(angle) * w;
    const dy = Math.sin(angle) * h;
    let reach = Infinity;
    corners.forEach(([ax, ay], corner) => {
      const [bx, by] = corners[(corner + 1) % corners.length] ?? [ax, ay];
      const cross = dx * (by - ay) - dy * (bx - ax);
      if (!cross) return;
      const along = (ax * (by - ay) - ay * (bx - ax)) / cross;
      const across = (ax * dy - ay * dx) / cross;
      if (along > 0 && across >= -1e-6 && across <= 1 + 1e-6) reach = Math.min(reach, along);
    });
    return Number.isFinite(reach) ? [dx * reach, dy * reach] : [0, 0];
  });
}

/** The outline part-way between shapes: `mix` holds a share for each of them. */
export function blendOutline(mix: [ShapeId, number][], w: number, h: number): string {
  const present = mix.filter(([, share]) => share > 0.001);
  const only = present.length === 1 ? present[0] : undefined;
  if (only) return outline(only[0], w, h);
  const total = present.reduce((sum, [, share]) => sum + share, 0) || 1;
  const points: Point[] = ANGLES.map(() => [0, 0]);
  for (const [shape, share] of present) {
    radial(shape, w, h).forEach(([px, py], index) => {
      const point = points[index];
      if (!point) return;
      point[0] += (px * share) / total;
      point[1] += (py * share) / total;
    });
  }
  return `M${points.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(1)}`).join('L')}Z`;
}
