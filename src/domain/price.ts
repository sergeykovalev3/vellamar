import { COPINGS, DECKS, EXTRAS, FINISHES, pick, type Design } from './design';
import { measures } from './geometry';

const SHAPE_FACTOR = { rectangle: 1, rounded: 1.06, roman: 1.1, oval: 1.14, lshape: 1.12 };

/** An illustrative figure, not a quote: the site labels it as an estimate. */
export function estimate(design: Design) {
  const { area, edge, volume } = measures(design);
  const lining = area + edge * ((design.shallow + design.deep) / 2);
  const deckArea =
    (design.length + 2 * design.deckWidth) * (design.width + 2 * design.deckWidth) - area;

  const lines = [
    { label: 'Excavation and shell', value: (14000 + volume * 520) * SHAPE_FACTOR[design.shape] },
    { label: 'Interior finish', value: lining * pick(FINISHES, design.finish).price },
    { label: 'Coping', value: edge * pick(COPINGS, design.coping).price },
    { label: 'Surround', value: deckArea * pick(DECKS, design.deck).price },
    {
      label: 'Steps, bench and lights',
      value: (design.steps === 'none' ? 600 : 2400) + (design.bench ? 1800 : 0) + design.lights * 450,
    },
    {
      label: 'Extras',
      value: EXTRAS.reduce((sum, extra) => sum + (design.extras[extra.id] ? extra.price : 0), 0),
    },
  ].filter((line) => line.value > 0);

  const total = Math.round(lines.reduce((sum, line) => sum + line.value, 0) / 100) * 100;
  return { lines, total };
}

export const money = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
