import { useEffect, type RefObject } from 'react';
import { createRipple } from './createRipple';
import { sceneFor, type WaterName } from './scenes';

type Ripple = NonNullable<ReturnType<typeof createRipple>>;

/** Keeps the water of one photo moving while it is on screen and `active`. */
export function useLivingWater(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  imageRef: RefObject<HTMLImageElement | null>,
  name: WaterName,
  active: boolean,
  interactive: boolean,
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!canvas || !image || !active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const host = canvas.closest('section') ?? canvas;
    let ripple: Ripple | null = null;
    let frame = 0;
    let visible = false;
    let rain = 0;
    let last = { x: -1000, y: -1000 };
    const now = () => (performance.now() / 1000) % 600;

    const loop = () => {
      if (interactive && (now() > rain || rain - now() > 10)) {
        // now and then something touches the surface on its own
        ripple?.drop(0.2 + Math.random() * 0.6, 0.55 + Math.random() * 0.35, now());
        rain = now() + 1.4 + Math.random() * 1.8;
      }
      ripple?.draw(now());
      frame = requestAnimationFrame(loop);
    };
    const play = () => {
      cancelAnimationFrame(frame);
      if (!visible || !image.complete || !image.naturalWidth) return;
      ripple ??= createRipple(canvas, image, sceneFor(name));
      if (!ripple) return;
      ripple.resize();
      frame = requestAnimationFrame(loop);
    };
    const touch = (event: Event) => {
      const { clientX, clientY, type } = event as PointerEvent;
      // one ring per stretch of movement, otherwise the surface turns to noise
      if (type === 'pointermove' && Math.hypot(clientX - last.x, clientY - last.y) < 70) return;
      last = { x: clientX, y: clientY };
      const box = canvas.getBoundingClientRect();
      ripple?.drop((clientX - box.left) / box.width, (clientY - box.top) / box.height, now());
    };
    const visibility = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      play();
    });

    visibility.observe(canvas);
    image.addEventListener('load', play);
    const sizes = new ResizeObserver(() => ripple?.resize());
    sizes.observe(canvas);
    if (interactive) {
      host.addEventListener('pointermove', touch);
      host.addEventListener('pointerdown', touch);
    }
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      sizes.disconnect();
      image.removeEventListener('load', play);
      host.removeEventListener('pointermove', touch);
      host.removeEventListener('pointerdown', touch);
    };
  }, [canvasRef, imageRef, name, active, interactive]);
}
