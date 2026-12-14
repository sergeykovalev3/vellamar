/** Everything a visitor can decide about their pool. Lengths in metres. */
export const SHAPES = [
  { id: 'rectangle', name: 'Rectangle' },
  { id: 'rounded', name: 'Soft corners' },
  { id: 'roman', name: 'Roman end' },
  { id: 'oval', name: 'Oval' },
  { id: 'lshape', name: 'L-shape' },
] as const;

export const STEPS_OPTIONS = [
  { id: 'none', name: 'Ladder only' },
  { id: 'corner', name: 'Corner' },
  { id: 'end', name: 'Full width' },
  { id: 'side', name: 'Side entry' },
] as const;

export const FINISHES = [
  { id: 'lagoon', name: 'Lagoon', color: '#1fa7b0', price: 90 },
  { id: 'azure', name: 'Azure', color: '#2178c4', price: 90 },
  { id: 'emerald', name: 'Emerald', color: '#1d7f66', price: 120 },
  { id: 'sand', name: 'Pale sand', color: '#8fc4b8', price: 105 },
  { id: 'graphite', name: 'Graphite', color: '#294a52', price: 135 },
] as const;

export const COPINGS = [
  { id: 'travertine', name: 'Travertine', color: '#e2d6c0', price: 160 },
  { id: 'limestone', name: 'Limestone', color: '#cfccc2', price: 140 },
  { id: 'basalt', name: 'Basalt', color: '#4b4d4c', price: 190 },
] as const;

export const DECKS = [
  { id: 'travertine', name: 'Travertine', price: 180 },
  { id: 'timber', name: 'Oak decking', price: 210 },
  { id: 'gravel', name: 'Gravel', price: 60 },
  { id: 'lawn', name: 'Lawn to the edge', price: 35 },
] as const;

export const EXTRAS = [
  { id: 'spa', name: 'Spa', note: 'Round, warm, beside the pool', price: 14500 },
  { id: 'jet', name: 'Swim jet', note: 'Swim against the current', price: 4200 },
  { id: 'cover', name: 'Automatic cover', note: 'Keeps heat in and leaves out', price: 9800 },
  { id: 'heating', name: 'Heat pump', note: 'A longer season', price: 5600 },
] as const;

export const FURNITURE = [
  { id: 'loungers', name: 'Loungers' },
  { id: 'parasol', name: 'Parasol' },
  { id: 'tree', name: 'Olive tree' },
  { id: 'planting', name: 'Planting' },
] as const;

export type ShapeId = (typeof SHAPES)[number]['id'];
export type StepsId = (typeof STEPS_OPTIONS)[number]['id'];
export type FinishId = (typeof FINISHES)[number]['id'];
export type CopingId = (typeof COPINGS)[number]['id'];
export type DeckId = (typeof DECKS)[number]['id'];
export type ExtraId = (typeof EXTRAS)[number]['id'];
export type FurnitureId = (typeof FURNITURE)[number]['id'];

export interface Design {
  shape: ShapeId;
  length: number;
  width: number;
  shallow: number;
  deep: number;
  steps: StepsId;
  bench: boolean;
  finish: FinishId;
  coping: CopingId;
  deck: DeckId;
  deckWidth: number;
  lights: number;
  extras: Record<ExtraId, boolean>;
  furniture: Record<FurnitureId, boolean>;
}

export const LIMITS = {
  length: { min: 4, max: 14, step: 0.1, unit: 'm' },
  width: { min: 2.5, max: 7, step: 0.1, unit: 'm' },
  shallow: { min: 0.9, max: 1.6, step: 0.05, unit: 'm' },
  deep: { min: 1.2, max: 2.4, step: 0.05, unit: 'm' },
  deckWidth: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
  lights: { min: 0, max: 8, step: 1, unit: '' },
} as const;

export type NumberKey = keyof typeof LIMITS;

export const DEFAULT_DESIGN: Design = {
  shape: 'rectangle',
  length: 8,
  width: 4,
  shallow: 1.2,
  deep: 1.7,
  steps: 'corner',
  bench: false,
  finish: 'lagoon',
  coping: 'travertine',
  deck: 'travertine',
  deckWidth: 1.8,
  lights: 3,
  extras: { spa: false, jet: false, cover: false, heating: false },
  furniture: { loungers: true, parasol: true, tree: true, planting: true },
};

export function pick<T extends { id: string }>(list: readonly T[], id: T['id']): T {
  return list.find((item) => item.id === id) ?? list[0]!;
}

/** Keeps a number inside its limits, and the deep end never shallower than the shallow one. */
export function withNumber(design: Design, key: NumberKey, value: number): Design {
  const { min, max, step } = LIMITS[key];
  if (!Number.isFinite(value)) return design;
  const clamped = Math.min(max, Math.max(min, Math.round(value / step) * step));
  const next = { ...design, [key]: Number(clamped.toFixed(2)) };
  if (key === 'shallow') next.deep = Math.max(next.deep, next.shallow);
  if (key === 'deep') next.shallow = Math.min(next.shallow, next.deep);
  return next;
}
