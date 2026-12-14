import { Link } from 'react-router';
import { LiveImage } from '../water/LiveImage';
import { Branches } from './Branches';
import styles from './Hero.module.scss';

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.stage}>
        <LiveImage
          name="hero"
          sizes="(max-width: 767px) 230vw, 100vw"
          alt="A long pool beside a stone house lit from inside at dusk"
          className={styles.photo}
          eager
        />
      </div>
      <Branches />
      <div className={styles.copy}>
        <h1 className={styles.title}>
          <span>
            <span>Still water,</span>
          </span>
          <span>
            <span>built to last.</span>
          </span>
        </h1>
        <p className={styles.lead}>We design and build swimming pools around the house you live in.</p>
        <div className={styles.actions}>
          <Link to="/configurator" className={styles.primary} viewTransition>
            Design your pool
          </Link>
          <a href="#projects" className={styles.secondary}>
            See our pools
          </a>
        </div>
      </div>
    </section>
  );
}
