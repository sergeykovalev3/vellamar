import { useDesignStore } from '../store/useDesignStore';
import { Ground, Objects } from './Garden';
import { Lamps } from './Lamps';
import { Measures } from './Measures';
import styles from './Plan.module.scss';
import { PlanDefs } from './PlanDefs';
import { Spa } from './Spa';
import { useSmoothDesign } from './useSmoothDesign';
import { Water } from './Water';

/** The garden seen from straight above. */
export function Plan() {
  const { design, path } = useSmoothDesign();
  const night = useDesignStore((state) => state.night);
  const w = Math.max((design.length + 2 * design.deckWidth) * 100 + 260, 1300);
  const h = Math.max((design.width + 2 * design.deckWidth) * 100 + 240, 800);

  return (
    <svg
      className={styles.plan}
      viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`}
      role="img"
      aria-label={`Plan of a ${design.length.toFixed(1)} by ${design.width.toFixed(1)} metre pool`}
    >
      <PlanDefs clip={path} />
      {/* named so the order window can show the same drawing again */}
      <g id="plan-drawing">
      <Ground design={design} />
      <Spa design={design} />
      <Water design={design} path={path} night={night} />
      <Objects design={design} />
      {/* evening falls on the whole garden, then the lamps come back on top */}
      <rect className={styles.dusk} data-night={night} x="-3000" y="-2000" width="6000" height="4000" />
      <Lamps design={design} night={night} />
      <Measures design={design} />
      </g>
    </svg>
  );
}
