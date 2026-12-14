import styles from './Footer.module.scss';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.brand}>
        <Logo />
      </p>
      <p>Custom swimming pools, designed and built.</p>
      <p>
        <a href="mailto:studio@vellamar.example.com">studio@vellamar.example.com</a>
        <br />
        +1 202 555 0142
      </p>
      <p className={styles.credit}>
        Designed by S. Kovalev{' · '}
        <a href="https://skovalev.com" target="_blank">
          skovalev.com
        </a>
      </p>
    </footer>
  );
}
