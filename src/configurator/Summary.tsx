import { useState } from 'react';
import { measures } from '../domain/geometry';
import { estimate, money } from '../domain/price';
import { useTween } from '../motion/useTween';
import { OrderDialog } from './OrderDialog';
import { useDesignStore } from '../store/useDesignStore';
import styles from './Summary.module.scss';

export function Summary() {
  const design = useDesignStore((state) => state.design);
  const reset = useDesignStore((state) => state.reset);
  const [open, setOpen] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const { area, volume, edge } = measures(design);
  const { lines, total } = estimate(design);
  // the figure counts up or down to its new value
  const [shown = total] = useTween([total], 160);

  return (
    <div className={styles.summary}>
      <div className={styles.details} data-open={open} inert={!open}>
        <dl className={styles.lines}>
          {lines.map((line) => (
            <div key={line.label}>
              <dt>{line.label}</dt>
              <dd>{money(Math.round(line.value / 100) * 100)}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className={styles.facts}>
        <span>{area.toFixed(1)} m² of water</span>
        <span>{Math.round(volume * 1000).toLocaleString('en-US')} litres</span>
        <span>{edge.toFixed(1)} m of coping</span>
      </p>
      <div className={styles.total}>
        <p>
          <small>Estimate</small>
          <output>{money(Math.round(shown / 100) * 100)}</output>
        </p>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Hide details' : 'What is in it'}
        </button>
        <button type="button" onClick={reset}>
          Start over
        </button>
        <button type="button" className={styles.order} onClick={() => setOrdering(true)}>
          Request this design
        </button>
      </div>
      {ordering && <OrderDialog onClose={() => setOrdering(false)} />}
    </div>
  );
}
