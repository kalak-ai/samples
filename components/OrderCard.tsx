import type { Order } from '../lib/orders';
import styles from './OrderCard.module.css';

// One order. The name stays on one line, so a long name runs out of the card.
export default function OrderCard({ order }: { order: Order }) {
  return (
    <li className={styles.order} data-testid="order-card">
      <p className={styles.name}>{order.name}</p>
      <p className={styles.meta}>
        ${order.total} · {order.email ?? 'no email'} · {order.status}
      </p>
    </li>
  );
}
