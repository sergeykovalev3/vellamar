import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

const STEP_MS = 800;
const QUIET_MS = 160;
// a wheel that never pauses still moves on, only slowly
const HELD_MS = 900;
const WHEEL_OWNS_MS = 1200;

/**
 * The section is taller than the screen and its panel is sticky, so the browser does the pinning.
 * Each step owns an equal slice of the spare height. One turn of the wheel jumps a whole slice,
 * which cannot be seen because the pinned panel does not move.
 */
export function useStepScroll(ref: RefObject<HTMLElement | null>, count: number) {
  const [step, setStep] = useState(0);
  // the step on show; the scroll position follows it, never the other way round during a wheel
  const shown = useRef(0);

  const show = useCallback((index: number) => {
    shown.current = index;
    setStep(index);
  }, []);

  const measure = useCallback(() => {
    const element = ref.current;
    if (!element) return null;
    const { top, height, bottom } = element.getBoundingClientRect();
    const slice = (height - window.innerHeight) / (count - 1);
    const at = Math.min(count - 1, Math.max(0, Math.round(-top / slice)));
    const pinned = top <= 1 && bottom >= window.innerHeight - 1;
    return { at, pinned, start: window.scrollY + top, slice };
  }, [ref, count]);

  const goTo = useCallback(
    (index: number) => {
      const now = measure();
      if (!now) return;
      show(index);
      window.scrollTo({ top: now.start + index * now.slice, behavior: 'instant' });
    },
    [measure, show],
  );

  useEffect(() => {
    let lockedUntil = 0;
    let lastWheel = -WHEEL_OWNS_MS;
    let wasPinned = measure()?.pinned ?? false;
    // arriving by wheel: the first step gets seen before anything else happens
    const notePin = (pinned: boolean, time: number) => {
      if (pinned && !wasPinned && time - lastWheel < WHEEL_OWNS_MS) lockedUntil = time + STEP_MS;
      wasPinned = pinned;
    };
    const onScroll = () => {
      const now = measure();
      if (!now) return;
      const time = performance.now();
      const wheeling = time - lastWheel < WHEEL_OWNS_MS;
      notePin(now.pinned, time);
      // outside the pin the side it was left by decides; inside, touch and scrollbar do
      if (!now.pinned || !wheeling) show(now.at);
    };
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || !event.deltaY) return;
      const time = performance.now();
      const pinned = measure()?.pinned ?? false;
      // the wheel can outrun the scroll event, so the arrival is checked here too
      notePin(pinned, time);
      // a touchpad keeps sending events after the gesture; they belong to the same turn
      const coasting = time - lastWheel < QUIET_MS && time < lockedUntil + HELD_MS;
      lastWheel = time;
      if (!pinned) return;
      const next = shown.current + Math.sign(event.deltaY);
      const busy = time < lockedUntil || coasting;
      if (!busy && (next < 0 || next >= count)) return;
      event.preventDefault();
      if (busy) return;
      lockedUntil = time + STEP_MS;
      goTo(next);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
    };
  }, [measure, goTo, show, count]);

  return { step, goTo };
}
