import type { Design, ShapeId } from './design';

const corner = (shape: ShapeId, w: number, h: number) =>
  shape === 'rounded' ? Math.min(w, h) * 0.22 : 0;

/** Outline of the water in centimetres, centred on 0,0. */
export function outline(shape: ShapeId, w: number, h: number): string {
  const x = -w / 2;
  const y = -h / 2;
  if (shape === 'oval') {
    return `M${x} 0a${w / 2} ${h / 2} 0 1 0 ${w} 0a${w / 2} ${h / 2} 0 1 0 ${-w} 0Z`;
  }
  if (shape === 'roman') {
    return `M${x} ${y}H${w / 2 - h / 2}a${h / 2} ${h / 2} 0 0 1 0 ${h}H${x}Z`;
  }
  if (shape === 'lshape') {
    return `M${x} ${y}H${w / 2}v${h * 0.6}h${-w * 0.4}v${h * 0.4}H${x}Z`;
  }
  if (shape === 'rectangle') return `M${x} ${y}h${w}v${h}h${-w}Z`;
  const r = corner(shape, w, h);
  return `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${2 * r - w}q${-r} 0 ${-r} ${-r}v${2 * r - h}q0 ${-r} ${r} ${-r}Z`;
}

export function measures({ shape, length: l, width: w, shallow, deep }: Design) {
  const r = corner(shape, l, w);
  const h = w / 2;
  const table: Record<ShapeId, [area: number, edge: number]> = {
    rectangle: [l * w, 2 * (l + w)],
    rounded: [l * w - (4 - Math.PI) * r * r, 2 * (l + w) - 8 * r + 2 * Math.PI * r],
    roman: [(l - h) * w + (Math.PI * h * h) / 2, 2 * (l - h) + w + Math.PI * h],
    oval: [
      (Math.PI * l * w) / 4,
      (Math.PI / 2) * (3 * (l + w) - Math.sqrt((3 * l + w) * (l + 3 * w))),
    ],
    lshape: [l * w * 0.84, 2 * (l + w)],
  };
  const [area, edge] = table[shape];
  return { area, edge, volume: (area * (shallow + deep)) / 2 };
}
