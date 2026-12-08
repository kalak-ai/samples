import Link from 'next/link';
import MainNav from './MainNav';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/">
        Sample Shop
      </Link>
      <span className={styles.status}>
        <span className={`${styles.statusDot} pulse-dot`} aria-hidden="true"></span>Store open
      </span>
      <MainNav />
      <Link className={styles.account} href="/account">
        Your account
      </Link>
      <a className={`button ${styles.contact}`} href="mailto:sales@example.com">
        Contact sales
      </a>
    </header>
  );
}
