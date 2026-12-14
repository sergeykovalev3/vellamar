import { create } from 'zustand';
import {
  DEFAULT_DESIGN,
  withNumber,
  type Design,
  type ExtraId,
  type FurnitureId,
  type NumberKey,
} from '../domain/design';

interface DesignState {
  design: Design;
  night: boolean;
  setNumber: (key: NumberKey, value: number) => void;
  set: <K extends 'shape' | 'steps' | 'bench' | 'finish' | 'coping' | 'deck'>(
    key: K,
    value: Design[K],
  ) => void;
  toggleExtra: (id: ExtraId) => void;
  toggleFurniture: (id: FurnitureId) => void;
  setNight: (night: boolean) => void;
  reset: () => void;
}

export const useDesignStore = create<DesignState>((set) => ({
  design: DEFAULT_DESIGN,
  night: false,
  setNumber: (key, value) => set((state) => ({ design: withNumber(state.design, key, value) })),
  set: (key, value) => set((state) => ({ design: { ...state.design, [key]: value } })),
  toggleExtra: (id) =>
    set(({ design }) => ({
      design: { ...design, extras: { ...design.extras, [id]: !design.extras[id] } },
    })),
  toggleFurniture: (id) =>
    set(({ design }) => ({
      design: { ...design, furniture: { ...design.furniture, [id]: !design.furniture[id] } },
    })),
  setNight: (night) => set({ night }),
  reset: () => set({ design: DEFAULT_DESIGN, night: false }),
}));
