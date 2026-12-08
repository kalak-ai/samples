import { redirect } from 'next/navigation';
import AccountPanel from '../../components/AccountPanel';
import LiveVisitors from '../../components/LiveVisitors';
import OrdersList from '../../components/OrdersList';
import OrdersSummary from '../../components/OrdersSummary';
import RecentOrders from '../../components/RecentOrders';
import Recommendations from '../../components/Recommendations';
import SessionNotice from '../../components/SessionNotice';
import { currentUser } from '../../lib/session';
import styles from './account.module.css';

export const metadata = { title: 'Your account · Sample Shop' };

// Behind the sign-in: without a session, the page sends the visitor to /sign-in.
export default async function AccountPage() {
  const user = await currentUser();
  if (!user) redirect('/sign-in');
  return (
    <div className={`page ${styles.account}`}>
      <h1>Your account</h1>
      <SessionNotice expires={user.expires} />
      <AccountPanel />
      <LiveVisitors />
      <OrdersList />
      <RecentOrders />
      <OrdersSummary />
      <Recommendations />
    </div>
  );
}
