'use client';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { getMe, type Me } from '../lib/api';
import styles from './AccountPanel.module.css';

// The signed-in person's name and role, loaded from GET /api/me. Only an admin sees the "Admin" link.
export default function AccountPanel() {
  const [me, setMe] = useState<Me | null>(null);
  useEffect(() => {
    getMe()
      .then(setMe)
      .catch(() => setMe(null));
  }, []);

  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}>Your details</h2>
      <p>
        Signed in as <strong data-testid="user-name">{me?.name ?? '…'}</strong>
        {me && <span className={styles.role}> ({me.role})</span>}
      </p>
      <div className={styles.links}>
        {me?.role === 'admin' && <Link href="/admin">Admin</Link>}
        <button className="button" type="button" onClick={() => signOut({ callbackUrl: '/sign-in' })}>
          Sign out
        </button>
      </div>
    </section>
  );
}
