import { useMemo } from 'react';
import { SHAPES } from '../domain/design';
import { blendOutline } from '../domain/morph';
import { useTween } from '../motion/useTween';
import { useDesignStore } from '../store/useDesignStore';

/** The design as it is drawn: sizes glide and one shape melts into another. */
export function useSmoothDesign() {
  const target = useDesignStore((state) => state.design);
  const [length = 0, width = 0, shallow = 0, deep = 0, deckWidth = 0, ...shares] = useTween([
    target.length,
    target.width,
    target.shallow,
    target.deep,
    target.deckWidth,
    ...SHAPES.map((shape) => (shape.id === target.shape ? 1 : 0)),
  ]);
  const mix = shares.join();
  const path = useMemo(
    () =>
      blendOutline(
        SHAPES.map((shape, index) => [shape.id, Number(mix.split(',')[index])]),
        length * 100,
        width * 100,
      ),
    [mix, length, width],
  );

  return { design: { ...target, length, width, shallow, deep, deckWidth }, path };
}
