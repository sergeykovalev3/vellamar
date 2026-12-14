import type { ReactNode } from 'react';
import { LIMITS, type NumberKey } from '../domain/design';
import { useDesignStore } from '../store/useDesignStore';
import styles from './Fields.module.scss';

export function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.group}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Slider({ name, label }: { name: NumberKey; label: string }) {
  const value = useDesignStore((state) => state.design[name]);
  const setNumber = useDesignStore((state) => state.setNumber);
  const { min, max, step, unit } = LIMITS[name];
  const digits = step >= 1 ? 0 : step >= 0.1 ? 1 : 2;

  return (
    <label className={styles.slider}>
      <span>
        {label}
        <output>
          {value.toFixed(digits)} {unit}
        </output>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ backgroundSize: `${((value - min) / (max - min)) * 100}% 100%` }}
        onChange={(event) => setNumber(name, event.target.valueAsNumber)}
      />
    </label>
  );
}

interface ChipProps {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
  swatch?: string;
  /** Can be switched off again, unlike one choice out of a set. */
  toggle?: boolean;
}

export function Chip({ pressed, onClick, children, swatch, toggle }: ChipProps) {
  return (
    <button type="button" className={styles.chip} aria-pressed={pressed} data-toggle={toggle || undefined} onClick={onClick}>
      {swatch && <i style={{ background: swatch }} />}
      {children}
    </button>
  );
}
