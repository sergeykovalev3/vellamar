import { COPINGS, DECKS, EXTRAS, FINISHES, FURNITURE, SHAPES, STEPS_OPTIONS } from '../domain/design';
import { outline } from '../domain/geometry';
import { money } from '../domain/price';
import { useDesignStore } from '../store/useDesignStore';
import styles from './Fields.module.scss';
import { Chip, Group, Slider } from './Fields';
import { texture } from './textures';

export function Controls() {
  const { design, set, toggleExtra, toggleFurniture } = useDesignStore();

  return (
    <>
      <Group title="Shape">
        <div className={styles.shapes}>
          {SHAPES.map((shape) => (
            <Chip key={shape.id} pressed={design.shape === shape.id} onClick={() => set('shape', shape.id)}>
              <svg viewBox="-60 -34 120 68" aria-hidden="true">
                <path d={outline(shape.id, 104, 56)} />
              </svg>
              {shape.name}
            </Chip>
          ))}
        </div>
      </Group>
      <Group title="Size">
        <Slider name="length" label="Length" />
        <Slider name="width" label="Width" />
        <Slider name="shallow" label="Shallow end" />
        <Slider name="deep" label="Deep end" />
      </Group>
      <Group title="Getting in">
        <div className={styles.row}>
          {STEPS_OPTIONS.map((option) => (
            <Chip key={option.id} pressed={design.steps === option.id} onClick={() => set('steps', option.id)}>
              {option.name}
            </Chip>
          ))}
          <Chip toggle pressed={design.bench} onClick={() => set('bench', !design.bench)}>
            Sitting bench
          </Chip>
        </div>
      </Group>
      <Group title="Interior">
        <div className={styles.row}>
          {FINISHES.map((finish) => (
            <Chip key={finish.id} swatch={finish.color} pressed={design.finish === finish.id} onClick={() => set('finish', finish.id)}>
              {finish.name}
            </Chip>
          ))}
        </div>
      </Group>
      <Group title="Coping">
        <div className={styles.row}>
          {COPINGS.map((coping) => (
            <Chip key={coping.id} swatch={coping.color} pressed={design.coping === coping.id} onClick={() => set('coping', coping.id)}>
              {coping.name}
            </Chip>
          ))}
        </div>
      </Group>
      <Group title="Surround">
        <div className={styles.row}>
          {DECKS.map((deck) => (
            <Chip key={deck.id} swatch={`url(${texture(deck.id)}) center / 90px`} pressed={design.deck === deck.id} onClick={() => set('deck', deck.id)}>
              {deck.name}
            </Chip>
          ))}
        </div>
        <Slider name="deckWidth" label="Surround width" />
      </Group>
      <Group title="Light">
        <Slider name="lights" label="Underwater lamps" />
      </Group>
      <Group title="Extras">
        <div className={styles.extras}>
          {EXTRAS.map((extra) => (
            <Chip toggle key={extra.id} pressed={design.extras[extra.id]} onClick={() => toggleExtra(extra.id)}>
              <strong>{extra.name}</strong>
              <span>{extra.note}</span>
              <em>+ {money(extra.price)}</em>
            </Chip>
          ))}
        </div>
      </Group>
      <Group title="In the garden">
        <div className={styles.row}>
          {FURNITURE.map((item) => (
            <Chip toggle key={item.id} pressed={design.furniture[item.id]} onClick={() => toggleFurniture(item.id)}>
              {item.name}
            </Chip>
          ))}
        </div>
      </Group>
    </>
  );
}
