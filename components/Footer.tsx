import Link from 'next/link';
import styles from './Footer.module.css';

// A locked region: CODEOWNERS at the app's root names its owners.
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.note}>© Sample Shop</p>
      <nav className={styles.links} aria-label="Footer">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/animations">Animations</Link>
      </nav>
    </footer>
  );
}
