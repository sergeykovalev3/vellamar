import mark from '../assets/logo/mark.png';
import styles from './Logo.module.scss';

/** The symbol is a mask, so it always takes the colour of the text around it. */
export function Logo() {
  return (
    <span className={styles.logo}>
      <span className={styles.mark} style={{ maskImage: `url(${mark})` }} aria-hidden="true" />
      Vellamar
    </span>
  );
}
