import type { ReactNode } from 'react';
import styles from './Reveal.module.scss';
import { useInView } from './useInView';

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={styles.reveal} data-visible={inView} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
