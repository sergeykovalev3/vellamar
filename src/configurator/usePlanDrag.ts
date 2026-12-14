import { useRef, type PointerEvent } from 'react';
import { useDesignStore } from '../store/useDesignStore';

type Side = 'length' | 'width';

/** Pull an edge of the pool to resize it. The pool grows about its centre, hence the doubling. */
export function usePlanDrag() {
  const setNumber = useDesignStore((state) => state.setNumber);
  const drag = useRef<{ side: Side; from: number; value: number; scale: number } | null>(null);

  return (side: Side) => ({
    onPointerDown: (event: PointerEvent<SVGElement>) => {
      const matrix = event.currentTarget.ownerSVGElement?.getScreenCTM();
      if (!matrix) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      // the scale is frozen for the gesture, or the drawing would chase the pointer
      drag.current = {
        side,
        from: side === 'length' ? event.clientX : event.clientY,
        value: useDesignStore.getState().design[side],
        scale: matrix.a,
      };
    },
    onPointerMove: (event: PointerEvent<SVGElement>) => {
      const active = drag.current;
      if (!active) return;
      const now = active.side === 'length' ? event.clientX : event.clientY;
      setNumber(active.side, active.value + (2 * (now - active.from)) / active.scale / 100);
    },
    onPointerUp: () => {
      drag.current = null;
    },
  });
}
