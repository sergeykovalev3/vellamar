import { Link } from 'react-router';
import { Controls } from '../configurator/Controls';
import { Plan } from '../configurator/Plan';
import { Section } from '../configurator/Section';
import { Summary } from '../configurator/Summary';
import { useDesignStore } from '../store/useDesignStore';
import styles from './ConfiguratorPage.module.scss';

export default function ConfiguratorPage() {
  const night = useDesignStore((state) => state.night);
  const setNight = useDesignStore((state) => state.setNight);

  return (
    <main className={styles.layout}>
      <div className={styles.board}>
        <Link to="/" className={styles.back} viewTransition>
          <span aria-hidden="true">←</span> Back to site
        </Link>
        <div className={styles.plan}>
          <Plan />
        </div>
        <div className={styles.section}>
          <Section />
        </div>
      </div>
      <aside className={styles.panel}>
        <div className={styles.scroll}>
          <h1>Design your pool</h1>
          <p>Choose below, or pull the round handles on the plan.</p>
          <div className={styles.switch} role="group" aria-label="Time of day">
            <button type="button" aria-pressed={!night} onClick={() => setNight(false)}>
              Day
            </button>
            <button type="button" aria-pressed={night} onClick={() => setNight(true)}>
              Evening
            </button>
          </div>
          <Controls />
        </div>
        <Summary />
      </aside>
    </main>
  );
}
