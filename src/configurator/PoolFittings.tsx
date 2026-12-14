import type { Design } from '../domain/design';
import styles from './Plan.module.scss';
import { Presence } from './Presence';

const STEP = 32;
const TREADS = [3, 2, 1];

/** What is built inside the shell: steps, bench, ladder and swim jet. */
export function PoolFittings({ design }: { design: Design }) {
  const w = design.length * 100;
  const h = design.width * 100;
  const left = -w / 2;
  const top = -h / 2;
  const oval = design.shape === 'oval';
  const lshape = design.shape === 'lshape';

  return (
    <g className={styles.fittings}>
      <Presence on={design.steps === 'end'}>
        {TREADS.map((n) => (
          <rect key={n} x={left} y={top} width={n * STEP + (oval ? w * 0.1 : 0)} height={h} />
        ))}
      </Presence>
      <Presence on={design.steps === 'corner'}>
        {TREADS.map((n) => (
          <circle key={n} cx={left} cy={top} r={n * STEP * 1.5 + (oval ? Math.min(w, h) * 0.24 : 0)} />
        ))}
      </Presence>
      <Presence on={design.steps === 'side'}>
        {TREADS.map((n) => (
          <rect key={n} x={left + w * 0.08} y={top} width={Math.min(w * 0.4, 260)} height={n * STEP} />
        ))}
      </Presence>
      <Presence on={design.steps === 'none'}>
        <g className={styles.ladder}>
          <path d={`M${left + 60} ${top}v46M${left + 105} ${top}v46`} />
          <path d={`M${left + 60} ${top + 16}h45M${left + 60} ${top + 34}h45`} />
        </g>
      </Presence>
      <Presence on={design.bench}>
        <rect x={lshape ? left : left + w * 0.3} y={h / 2 - 48} width={w * (lshape ? 0.55 : 0.5)} height={48} />
      </Presence>
      <Presence on={design.extras.jet}>
        <g className={styles.jet}>
          {[-28, 0, 28].map((dy) => (
            <path key={dy} d={`M${w / 2 - 20} ${(lshape ? -h * 0.2 : 0) + dy}h-190`} />
          ))}
        </g>
      </Presence>
    </g>
  );
}
