import { Reveal } from '../Reveal';
import styles from './Contact.module.scss';

const NEXT = [
  ['A short call', 'We talk through the garden and how you want to use the water.'],
  ['A site visit', 'Levels, soil, access and where the sun goes.'],
  ['A drawing and estimate', 'A plan you can change before anything is built.'],
];

export function ContactAside() {
  return (
    <div className={styles.aside}>
      <Reveal>
        <h2>Tell us about your garden</h2>
      </Reveal>
      <ol>
        {NEXT.map(([title, text], index) => (
          <li key={title}>
            <Reveal delay={index * 150}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
