import styles from './Badge.module.css';

// A small element that nothing uses yet, for checks that insert it.
export default function Badge({ label = 'New' }: { label?: string }) {
  return <span className={styles.badge}>{label}</span>;
}
