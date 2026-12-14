import { COPINGS, DECKS, EXTRAS, FINISHES, FURNITURE, pick, SHAPES, STEPS_OPTIONS } from '../domain/design';
import { measures } from '../domain/geometry';
import { estimate, money } from '../domain/price';
import { useDesignStore } from '../store/useDesignStore';
import styles from './DesignSheet.module.scss';

/** What the visitor chose: a copy of their drawing and the list beside it. */
export function DesignSheet() {
  const design = useDesignStore((state) => state.design);
  const { area, volume } = measures(design);
  const drawing = document.getElementById('plan-drawing')?.closest('svg')?.getAttribute('viewBox');
  const extras = EXTRAS.filter((item) => design.extras[item.id]).map((item) => item.name);
  const garden = FURNITURE.filter((item) => design.furniture[item.id]).map((item) => item.name);

  const rows = [
    ['Shape', pick(SHAPES, design.shape).name],
    ['Size', `${design.length.toFixed(1)} × ${design.width.toFixed(1)} m`],
    ['Depth', `${design.shallow.toFixed(2)} to ${design.deep.toFixed(2)} m`],
    ['Water', `${area.toFixed(1)} m², ${Math.round(volume * 1000).toLocaleString('en-US')} litres`],
    ['Getting in', pick(STEPS_OPTIONS, design.steps).name + (design.bench ? ', sitting bench' : '')],
    ['Interior', pick(FINISHES, design.finish).name],
    ['Coping', pick(COPINGS, design.coping).name],
    ['Surround', `${pick(DECKS, design.deck).name}, ${design.deckWidth.toFixed(1)} m`],
    ['Lamps', String(design.lights)],
    ['Extras', extras.join(', ') || 'None'],
    ['In the garden', garden.join(', ') || 'Nothing'],
    ['Estimate', money(estimate(design).total)],
  ];

  return (
    <section className={styles.sheet}>
      <h3>Your design</h3>
      {drawing && (
        <svg viewBox={drawing} role="img" aria-label="Your pool seen from above">
          <use href="#plan-drawing" />
        </svg>
      )}
      <dl>
        {rows.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
