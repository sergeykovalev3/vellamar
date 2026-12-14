import type { CSSProperties } from 'react';
import { MOMENTS } from './moments';
import styles from './SunArc.module.scss';

const along = (at: number) => ({ '--at': at }) as CSSProperties;

/** The sun's path over the house: pick an hour and the sun travels there. */
export function SunArc({ index, onPick }: { index: number; onPick: (index: number) => void }) {
  return (
    <div className={styles.arc}>
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60 Q50 -60 100 60" />
      </svg>
      <i className={styles.sun} data-night={index === MOMENTS.length - 1} style={along(MOMENTS[index]?.at ?? 0)} />
      {MOMENTS.map((moment, itemIndex) => (
        <button
          key={moment.name}
          type="button"
          style={along(moment.at)}
          aria-pressed={index === itemIndex}
          onClick={() => onPick(itemIndex)}
        >
          <span>{moment.name}</span>
          <small>{moment.time}</small>
        </button>
      ))}
    </div>
  );
}
