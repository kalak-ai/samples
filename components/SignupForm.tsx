'use client';
import { useEffect, useState } from 'react';
import styles from './SignupForm.module.css';
import Toast from './Toast';

// The form "Create an account". Sending it shows the "Saved" toast for three seconds.
export default function SignupForm() {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (!saved) return undefined;
    const timer = setTimeout(() => setSaved(false), 3000);
    return () => clearTimeout(timer);
  }, [saved]);

  const send = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <>
      <form className={styles.form} aria-labelledby="signup-heading" onSubmit={send}>
        <h2 id="signup-heading">Create an account</h2>
        <label>
          Name <input className="field" name="name" type="text" autoComplete="name" />
        </label>
        <label>
          Email <input className="field" name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Password <input className="field" name="password" type="password" autoComplete="new-password" />
        </label>
        <button className="button" type="submit">
          Create account
        </button>
      </form>
      <Toast shown={saved} />
    </>
  );
}
