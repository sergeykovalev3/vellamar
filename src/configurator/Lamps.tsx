import { LIMITS, type Design } from '../domain/design';
import styles from './Plan.module.scss';

/** Lamps sit in the long walls, taking turns between the two sides. */
export function Lamps({ design, night }: { design: Design; night: boolean }) {
  const w = design.length * 100;
  const h = design.width * 100;
  const inset = design.shape === 'oval' ? 0.66 : 0.94;

  return (
    <g clipPath="url(#water-clip)" style={{ mixBlendMode: 'screen' }}>
      {Array.from({ length: LIMITS.lights.max }, (_, index) => {
        const x = -w / 2 + (w * (index + 0.7)) / (Math.max(design.lights, index + 1) + 0.4);
        const far = index % 2 === 1;
        // on the L-shape the wall steps in along part of the far side
        const wall = design.shape === 'lshape' && far && x > w * 0.1 ? h * 0.1 : h / 2;
        const y = (far ? 1 : -1) * wall * inset;
        // a lamp under the closed part of the cover is not seen
        const hidden = design.extras.cover && x < -w * 0.08;
        return (
          <g
            key={index}
            className={styles.lamp}
            data-on={index < design.lights && !hidden}
            style={{ transform: `translate(${x}px, ${y}px)` }}
          >
            <circle className={styles.halo} data-on={night} r="230" fill="url(#lamp)" />
            <circle r="34" fill="url(#lamp)" opacity="0.8" />
            <circle r="9" fill="#fffdf0" />
          </g>
        );
      })}
    </g>
  );
}
