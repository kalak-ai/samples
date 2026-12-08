import Link from 'next/link';
import { redirect } from 'next/navigation';
import SignInForm from '../../components/SignInForm';
import { currentUser } from '../../lib/session';

export const metadata = { title: 'Sign in · Sample Shop' };

export default async function SignInPage() {
  if (await currentUser()) redirect('/account');
  return (
    <div className="page">
      <SignInForm />
      <p>
        After signing in you go to <Link href="/account">your account</Link>.
      </p>
    </div>
  );
}
