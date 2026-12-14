import type { CSSProperties } from 'react';
import { LiveImage } from '../water/LiveImage';
import styles from './PoolPlan.module.scss';

const MAX_LENGTH = 12;
const MAX_WIDTH = 6;

/** A plan of the pool seen from above that stretches to each size, filled with real moving water. */
export function PoolPlan({ length, width }: { length: number; width: number }) {
  const size = { '--w': length / MAX_LENGTH, '--h': width / MAX_WIDTH } as CSSProperties;

  return (
    <div className={styles.plan} style={size} role="img" aria-label={`Plan of a pool ${length} by ${width} metres`}>
      <div className={styles.pool}>
        {/* the water keeps the size of the largest pool, so the mosaic never stretches */}
        <div className={styles.water}>
          <LiveImage name="plan-water" sizes="(max-width: 767px) 90vw, 50vw" alt="" interactive={false} />
        </div>
        <i className={styles.steps} />
      </div>
      <span className={styles.length}>{length} m</span>
      <span className={styles.width}>{width} m</span>
    </div>
  );
}
