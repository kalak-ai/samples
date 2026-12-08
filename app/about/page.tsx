import Journal from '../../components/Journal';
import RenderedAt from '../../components/RenderedAt';
import styles from './about.module.css';

export const metadata = { title: 'About · Sample Shop' };

// Rendered on each request: the journal comes from the content system, and the time from the server.
export const dynamic = 'force-dynamic';

export default function AboutPage() {
  return (
    <div className={`page ${styles.about}`}>
      <h1>About Sample Shop</h1>
      <p>Sample Shop sells a few useful things for the kitchen, each made by hand in small batches.</p>
      <h2 id="careers">Careers</h2>
      <p>We have no open positions at the moment.</p>
      <Journal />
      <RenderedAt serverTime={new Date().toISOString()} />
    </div>
  );
}
