import type { Design } from '../domain/design';
import styles from './Plan.module.scss';
import { usePlanDrag } from './usePlanDrag';

/** Dimension lines and the two handles that resize the pool. */
export function Measures({ design }: { design: Design }) {
  const drag = usePlanDrag();
  const halfL = design.length * 50;
  const halfW = design.width * 50;

  return (
    <g className={styles.measures}>
      <path d={`M${-halfL} ${halfW + 76}H${halfL}M${-halfL} ${halfW + 58}v36M${halfL} ${halfW + 58}v36`} />
      <text y={halfW + 126} textAnchor="middle">
        {design.length.toFixed(1)} m
      </text>
      <path d={`M${halfL + 76} ${-halfW}V${halfW}M${halfL + 58} ${-halfW}h36M${halfL + 58} ${halfW}h36`} />
      <text x={halfL + 98} y="12">
        {design.width.toFixed(1)} m
      </text>
      <g className={styles.handleX} transform={`translate(${halfL} 0)`} {...drag('length')}>
        <circle className={styles.reach} r="50" />
        <circle r="34" />
        <path d="M-16 0h32M-8 -8l-8 8 8 8M8 -8l8 8-8 8" />
      </g>
      <g className={styles.handleY} transform={`translate(0 ${halfW})`} {...drag('width')}>
        <circle className={styles.reach} r="50" />
        <circle r="34" />
        <path d="M0 -16v32M-8 -8l8-8 8 8M-8 8l8 8 8-8" />
      </g>
    </g>
  );
}
