import branchA from '../../assets/photos/branch-a.webp';
import branchB from '../../assets/photos/branch-b.webp';
import styles from './Branches.module.scss';

/** Olive branches in front of the lens. Each swings whole from its stem, so nothing bends out of shape. */
export function Branches() {
  return (
    <div className={styles.branches} aria-hidden="true">
      <img src={branchA} alt="" className={styles.right} />
      <img src={branchB} alt="" className={styles.left} />
    </div>
  );
}
