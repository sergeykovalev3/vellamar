import { useEffect, useRef, useState } from 'react';

/** Numbers that glide to their new values instead of jumping there. */
export function useTween(targets: number[], pace = 130): number[] {
  const [values, setValues] = useState(targets);
  const current = useRef(targets);
  const goal = targets.join();

  useEffect(() => {
    const ends = goal.split(',').map(Number);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let before = performance.now();
    const tick = (now: number) => {
      const share = still ? 1 : 1 - Math.exp(-Math.max(0, now - before) / pace);
      before = now;
      let moving = false;
      current.current = ends.map((end, index) => {
        const value = current.current[index] ?? end;
        const next = value + (end - value) * share;
        if (Math.abs(end - next) < 0.002) return end;
        moving = true;
        return next;
      });
      setValues(current.current);
      if (moving) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [goal, pace]);

  return values;
}
