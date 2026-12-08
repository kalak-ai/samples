import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentUser } from '../../lib/session';

export const metadata = { title: 'Admin · Sample Shop' };

// Only for admins. Behind the sign-in like the account page.
export default async function AdminPage() {
  const user = await currentUser();
  if (!user) redirect('/sign-in');
  return (
    <div className="page">
      <h1>Admin</h1>
      {user.role === 'admin' ? <p>Every order in the shop is listed here.</p> : <p>Only admins can see this page.</p>}
      <Link href="/account">Back to your account</Link>
    </div>
  );
}
