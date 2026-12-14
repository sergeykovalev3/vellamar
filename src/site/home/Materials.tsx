import { Reveal } from '../Reveal';
import { LiveImage } from '../water/LiveImage';
import styles from './Materials.module.scss';

const MATERIALS = [
  {
    photo: 'material-stone' as const,
    name: 'Travertine coping',
    text: 'Honed, not polished, so it stays sure underfoot when wet and warm in the evening.',
  },
  {
    photo: 'material-tile' as const,
    name: 'Glazed ceramic',
    text: 'Small variations in the glaze give the water its depth and movement.',
  },
  {
    photo: 'material-light' as const,
    name: 'Underwater light',
    text: 'Warm or cool, recessed and placed so you see the glow, not the lamp.',
  },
];

export function Materials() {
  return (
    <section id="materials" className={styles.materials}>
      <Reveal>
        <h2 className={styles.heading}>What you touch and see</h2>
      </Reveal>
      <ul className={styles.columns}>
        {MATERIALS.map((material, index) => (
          <li key={material.name}>
            <Reveal delay={index * 160}>
              <div className={styles.picture}>
                <LiveImage
                  name={material.photo}
                  sizes="(max-width: 767px) 100vw, 33vw"
                  alt={material.name}
                  interactive={false}
                />
              </div>
              <h3>{material.name}</h3>
              <p>{material.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
