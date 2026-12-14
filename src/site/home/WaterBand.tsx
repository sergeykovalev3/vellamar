import { useInView } from '../useInView';
import { LiveImage } from '../water/LiveImage';
import styles from './WaterBand.module.scss';

export function WaterBand() {
  const { ref, inView } = useInView<HTMLElement>(0.55);

  return (
    <section ref={ref} className={styles.band} data-open={inView}>
      <div className={styles.window}>
        <LiveImage
          name="water"
          sizes="(max-width: 767px) 230vw, 100vw"
          alt="Light patterns on clear pool water over stone steps"
          className={styles.picture}
        />
      </div>
      <p>Clear to the last step.</p>
    </section>
  );
}
