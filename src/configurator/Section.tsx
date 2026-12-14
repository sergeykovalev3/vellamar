import { FINISHES, pick } from '../domain/design';
import styles from './Section.module.scss';
import { useSmoothDesign } from './useSmoothDesign';

/** A cut through the pool, lengthwise, with a person of 1.75 m for scale. */
export function Section() {
  const { design } = useSmoothDesign();
  const w = design.length * 100;
  const left = -w / 2;
  const shallow = design.shallow * 100;
  const deep = design.deep * 100;
  const water = 12;
  const shell = `M${left} 0V${shallow}H${left + w * 0.35}L${left + w * 0.65} ${deep}H${-left}V0`;
  const person = left + w * 0.2;

  return (
    <figure className={styles.section}>
      <svg viewBox="-760 -80 1520 360" role="img" aria-label={`Depth from ${design.shallow.toFixed(2)} to ${design.deep.toFixed(2)} metres`}>
        <path className={styles.earth} d={`M-760 0H${left}${shell.slice(shell.indexOf('V'))}H760V280H-760Z`} />
        <path className={styles.water} fill={pick(FINISHES, design.finish).color} d={`M${left} ${water}V${shallow}H${left + w * 0.35}L${left + w * 0.65} ${deep}H${-left}V${water}Z`} />
        <path className={styles.shell} d={shell} />
        <path
          className={`${styles.shell} ${styles.steps}`}
          data-on={design.steps !== 'none'}
          d={`M${left} ${shallow * 0.3}h32v${shallow * 0.23}h32v${shallow * 0.23}h32V${shallow}`}
        />
        <g className={styles.person} transform={`translate(${person} ${shallow - 175})`}>
          <circle cx="0" cy="14" r="14" />
          <path d="M-22 36Q0 28 22 36L17 98H9L7 175H1L0 108L-1 175H-7L-9 98H-17Z" />
        </g>
        <text x={left + 20} y={shallow + 46}>
          {design.shallow.toFixed(2)} m
        </text>
        <text x={-left - 20} y={deep + 46} textAnchor="end">
          {design.deep.toFixed(2)} m
        </text>
      </svg>
    </figure>
  );
}
