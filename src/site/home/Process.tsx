import { useRef } from 'react';
import { photo } from '../photos';
import styles from './Process.module.scss';
import { STEPS } from './processSteps';
import { useStepScroll } from './useStepScroll';

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const { step, goTo } = useStepScroll(ref, STEPS.length);

  return (
    <section ref={ref} id="process" className={styles.process}>
      <div className={styles.panel}>
        <div className={styles.visual}>
          {STEPS.map((item, index) => (
            <img
              key={item.photo}
              {...photo(item.photo)}
              sizes="(max-width: 767px) 100vw, 55vw"
              alt={item.title}
              data-active={step === index}
              loading="lazy"
            />
          ))}
        </div>
        <div className={styles.side}>
          <ol className={styles.steps}>
            {STEPS.map((item, index) => (
              <li key={item.title} data-state={index === step ? 'active' : index < step ? 'past' : 'next'}>
                <span>{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.marks}>
            {STEPS.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-label={item.title}
                aria-current={step === index}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
