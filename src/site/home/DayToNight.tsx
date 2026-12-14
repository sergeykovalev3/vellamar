import { useState } from 'react';
import { useInView } from '../useInView';
import { LiveImage } from '../water/LiveImage';
import styles from './DayToNight.module.scss';
import { MOMENTS } from './moments';
import { SunArc } from './SunArc';
import { useSlider } from './useSlider';

export function DayToNight() {
  const { ref, inView } = useInView<HTMLElement>(0.5);
  const hours = useSlider(MOMENTS.length, ref);
  // the day turns by itself until the visitor picks an hour
  const [auto, setAuto] = useState(true);
  const moment = MOMENTS[hours.index] ?? MOMENTS[0]!;

  return (
    <section ref={ref} className={styles.section} data-visible={inView}>
      {MOMENTS.map((item, index) => {
        const state = index === hours.index ? 'active' : index === hours.previous ? 'previous' : 'idle';
        return (
          <div key={item.name} className={styles.layer} data-state={state}>
            <LiveImage
              name={item.photo}
              sizes="(max-width: 767px) 230vw, 100vw"
              alt={`The house and pool, ${item.name.toLowerCase()}`}
              className={styles.picture}
              active={state !== 'idle'}
              interactive={false}
            />
          </div>
        );
      })}
      <div className={styles.copy}>
        <h2>Designed for both halves of the day.</h2>
        <p key={moment.name} aria-live="polite">
          {moment.line}
        </p>
      </div>
      <SunArc
        index={hours.index}
        onPick={(index) => {
          setAuto(false);
          hours.show(index);
        }}
      />
      {auto && <i key={hours.index} className={styles.timer} onAnimationEnd={hours.next} />}
    </section>
  );
}
