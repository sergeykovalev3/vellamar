import { COPINGS, FINISHES, pick, type Design } from '../domain/design';
import styles from './Plan.module.scss';
import { Presence } from './Presence';

export function Spa({ design }: { design: Design }) {
  const x = -design.length * 50 - 150;
  const y = design.width * 50 - 100;

  return (
    <g transform={`translate(${x} ${y})`}>
      <Presence on={design.extras.spa}>
        <circle r="124" className={styles.coping} fill={pick(COPINGS, design.coping).color} stroke="#1d2b28" strokeOpacity="0.45" strokeWidth="3" />
        <circle r="100" className={styles.finish} fill={pick(FINISHES, design.finish).color} />
        <circle r="100" fill="url(#caustics)" className={styles.glint} />
        <circle r="64" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="16" />
        {[0, 1, 2].map((ring) => (
          <circle key={ring} className={styles.bubble} r="30" style={{ animationDelay: `${ring * -0.8}s` }} />
        ))}
      </Presence>
    </g>
  );
}
