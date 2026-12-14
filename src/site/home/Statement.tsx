import type { CSSProperties } from 'react';
import { useInView } from '../useInView';
import styles from './Statement.module.scss';

const WORDS =
  'A pool is the one room of a house that is never quite still. We draw it for your light, your ground and the way you swim, then build it to look as if it was always there.'.split(
    ' ',
  );

export function Statement() {
  const { ref, inView } = useInView<HTMLElement>(0.5);

  return (
    <section ref={ref} className={styles.statement} data-visible={inView}>
      <p>
        {WORDS.map((word, index) => (
          <span key={index} style={{ '--order': index } as CSSProperties}>
            {word}{' '}
          </span>
        ))}
      </p>
    </section>
  );
}
