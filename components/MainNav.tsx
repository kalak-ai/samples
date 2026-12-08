'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './MainNav.module.css';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/animations', label: 'Animations' },
];

export default function MainNav() {
  const pathname = usePathname();
  return (
    <nav className={styles.nav} aria-label="Main">
      {links.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
          {label}
        </Link>
      ))}
      <Link className={styles.careers} href="/about#careers">
        Careers
      </Link>
    </nav>
  );
}
