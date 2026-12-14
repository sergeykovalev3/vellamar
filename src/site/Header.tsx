import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import styles from './Header.module.scss';
import { Logo } from './Logo';

const SECTIONS = [
  ['projects', 'Projects'],
  ['materials', 'Materials'],
  ['process', 'Process'],
  ['contact', 'Contact'],
] as const;

export function Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > window.innerHeight * 0.75);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className={styles.header} data-solid={solid}>
      <a href="#top" className={styles.brand}>
        <Logo />
      </a>
      <nav className={styles.nav} aria-label="Main">
        {SECTIONS.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <Link to="/configurator" className={styles.action} viewTransition>
        Design your pool
      </Link>
    </header>
  );
}
