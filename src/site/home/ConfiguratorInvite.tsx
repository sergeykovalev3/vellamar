import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useDesignStore } from '../../store/useDesignStore';
import { Reveal } from '../Reveal';
import styles from './ConfiguratorInvite.module.scss';
import { PoolPlan } from './PoolPlan';

const PRESETS = [
  { name: 'Family', length: 8, width: 4 },
  { name: 'Lap', length: 12, width: 2.5 },
  { name: 'Plunge', length: 4, width: 3.5 },
  { name: 'Grand', length: 12, width: 6 },
];

export function ConfiguratorInvite() {
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const setNumber = useDesignStore((state) => state.setNumber);
  const preset = PRESETS[index] ?? PRESETS[0]!;

  // the drawing keeps changing until the visitor picks a size themselves
  useEffect(() => {
    if (touched) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % PRESETS.length), 2600);
    return () => window.clearInterval(timer);
  }, [touched]);

  const pick = (next: number) => {
    const chosen = PRESETS[next];
    if (!chosen) return;
    setTouched(true);
    setIndex(next);
    // the configurator opens at the size chosen here
    setNumber('length', chosen.length);
    setNumber('width', chosen.width);
  };

  return (
    <section className={styles.invite}>
      <Reveal>
        <h2>Try the size on your own terms</h2>
        <p>Pick a starting size, then choose the shape, finish and garden around it, and watch the estimate as you go.</p>
        <div className={styles.presets}>
          {PRESETS.map((item, itemIndex) => (
            <button key={item.name} type="button" aria-pressed={index === itemIndex} onClick={() => pick(itemIndex)}>
              <span>{item.name}</span>
              {item.length} × {item.width} m
            </button>
          ))}
        </div>
        <Link to="/configurator" className={styles.open} viewTransition onClick={() => pick(index)}>
          Design your pool <span aria-hidden="true">→</span>
        </Link>
      </Reveal>
      <PoolPlan length={preset.length} width={preset.width} />
    </section>
  );
}
