import type { ReactNode } from 'react';
import styles from './Plan.module.scss';

/** Stays in the drawing while hidden, so it can fade away as smoothly as it arrives. */
export function Presence({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <g className={styles.presence} data-on={on}>
      {children}
    </g>
  );
}
