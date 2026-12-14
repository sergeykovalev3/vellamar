import { COPINGS, FINISHES, pick, type Design } from '../domain/design';
import styles from './Plan.module.scss';
import { PoolFittings } from './PoolFittings';

interface Props {
  design: Design;
  path: string;
  night: boolean;
}

export function Water({ design, path, night }: Props) {
  const w = design.length * 100;
  const h = design.width * 100;
  const coping = pick(COPINGS, design.coping).color;
  const cover = { x: -w / 2, y: -h / 2, width: w * 0.42, height: h };

  return (
    <g>
      {/* the coping is the outline drawn wide; its inner half is hidden by the water */}
      <path d={path} fill="none" stroke="#1d2b28" strokeOpacity="0.45" strokeWidth="68" strokeLinejoin="miter" />
      <path d={path} className={styles.coping} fill="none" stroke={coping} strokeWidth="64" strokeLinejoin="miter" />
      <g clipPath="url(#water-clip)">
        {/* inside the group, so the light on the water blends with the colour under it */}
        <path d={path} className={styles.finish} fill={pick(FINISHES, design.finish).color} />
        {/* darker where it is deeper */}
        <linearGradient id="depth">
          <stop offset="0" stopColor="#01222b" stopOpacity="0" />
          <stop offset="1" stopColor="#01222b" stopOpacity={(design.deep - 0.9) * 0.34} />
        </linearGradient>
        <path d={path} fill="url(#depth)" />
        <path d={path} fill="url(#mosaic)" />
        <PoolFittings design={design} />
        <rect className={styles.near} x="-1600" y="-1200" width="3200" height="2400" fill="url(#caustics)" />
        <rect className={styles.far} x="-1600" y="-1200" width="3200" height="2400" fill="url(#caustics-far)" />
        {/* shadow the coping casts into the water */}
        <path d={path} fill="none" stroke="#011a20" strokeOpacity="0.45" strokeWidth="44" filter="url(#soft)" />
        <path className={styles.shade} data-on={night} d={path} fill="#041a30" />
        {/* the cover rolls out from the end of the pool and back */}
        <g className={styles.cover} data-on={design.extras.cover}>
          <rect {...cover} fill="#c9d2d0" opacity="0.93" />
          {Array.from({ length: Math.floor(cover.width / 24) }, (_, index) => (
            <line key={index} x1={cover.x + index * 24} x2={cover.x + index * 24} y1={-h / 2} y2={h / 2} stroke="#6f7f7d" strokeWidth="2" />
          ))}
        </g>
      </g>
    </g>
  );
}
