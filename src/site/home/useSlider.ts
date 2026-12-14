import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

const HURRY = 5;

export function useSlider(count: number, root: RefObject<HTMLElement | null>) {
  const [state, setState] = useState({ index: 0, previous: -1, forward: true });
  const busy = useRef(false);
  const queued = useRef<{ index: number; forward: boolean } | null>(null);

  // the slide transitions, without the timer line under the titles
  const transitions = useCallback(
    () =>
      (root.current?.getAnimations({ subtree: true }) ?? []).filter(
        (animation) => animation instanceof CSSAnimation && !animation.animationName.includes('fill'),
      ),
    [root],
  );

  const show = (target: number, forward = target > state.index) => {
    const index = (target + count) % count;
    if (busy.current) {
      queued.current = { index, forward };
      transitions().forEach((animation) => animation.updatePlaybackRate(HURRY));
    } else if (index !== state.index) {
      busy.current = true;
      setState({ index, previous: state.index, forward });
    }
  };

  useEffect(() => {
    let stale = false;
    void Promise.allSettled(transitions().map((animation) => animation.finished)).then(() => {
      if (stale) return;
      busy.current = false;
      const next = queued.current;
      queued.current = null;
      if (next && next.index !== state.index) {
        busy.current = true;
        setState({ ...next, previous: state.index });
      }
    });
    return () => {
      stale = true;
    };
  }, [state, transitions]);

  const from = () => queued.current?.index ?? state.index;
  return { ...state, show, next: () => show(from() + 1, true), back: () => show(from() - 1, false) };
}
