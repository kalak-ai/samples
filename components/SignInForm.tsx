'use client';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import styles from './SignInForm.module.css';

// The shop's own sign-in form. A wrong email or password is refused by the server (401) and the form says so.
export default function SignInForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError(null);
    const result = await signIn('credentials', {
      redirect: false,
      email: String(form.get('email')),
      password: String(form.get('password')),
    });
    setBusy(false);
    if (!result || result.error) {
      // The failure path: the server refused the email and password.
      setError('Wrong email or password.');
      return;
    }
    router.push('/account');
    router.refresh();
  }

  return (
    <div className={styles.box}>
      <form className={styles.form} aria-labelledby="sign-in-heading" onSubmit={submit}>
        <h1 id="sign-in-heading">Sign in</h1>
        <label>
          Email <input className="field" name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Password <input className="field" name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <button className="button" type="submit" disabled={busy}>
          Sign in
        </button>
      </form>
      <p className={styles.or}>or</p>
      <button className="button" type="button" onClick={() => signIn('sample-id', { callbackUrl: '/account' })}>
        Sign in with Sample ID
      </button>
    </div>
  );
}
