'use client';
import styles from './RecentOrders.module.css';

// Three recent orders written out by hand, with no data behind them: the list a person can bind to the orders (DA-02.03).
export default function RecentOrders() {
  return (
    <section className={styles.recent}>
      <h2>Recent orders</h2>
      <ul className={styles.list}>
        <li>Copper Kettle</li>
        <li>Linen Apron</li>
        <li>Ceramic Mug</li>
      </ul>
    </section>
  );
}
