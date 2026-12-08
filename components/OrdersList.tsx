'use client';
import { useEffect, useState } from 'react';
import { getOrders } from '../lib/api';
import type { Order } from '../lib/orders';
import NewOrderForm from './NewOrderForm';
import OrderCard from './OrderCard';
import styles from './OrdersList.module.css';

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; items: Order[]; next: number | null };

// The orders, loaded from GET /api/orders when the page opens; "Load more" adds the next page.
// The list has its own loading, empty and error states.
export default function OrdersList() {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [loadingMore, setLoadingMore] = useState(false);

  const load = () => {
    setState({ status: 'loading' });
    getOrders()
      .then((page) => setState({ status: 'ready', ...page }))
      .catch(() => setState({ status: 'error' }));
  };

  useEffect(load, []);

  const loadMore = async () => {
    if (state.status !== 'ready' || state.next === null) return;
    setLoadingMore(true);
    try {
      const page = await getOrders(state.next);
      setState({ status: 'ready', items: [...state.items, ...page.items], next: page.next });
    } catch {
      setState({ status: 'error' });
    } finally {
      setLoadingMore(false);
    }
  };

  const added = (order: Order) => {
    if (state.status === 'ready') setState({ ...state, items: [order, ...state.items] });
  };

  return (
    <section className={styles.orders} aria-labelledby="orders-heading">
      <h2 id="orders-heading">Your orders</h2>
      {state.status === 'loading' && <p className={styles.note}>Loading your orders…</p>}
      {state.status === 'error' && (
        <div className={styles.error} role="alert">
          <p>Could not load your orders.</p>
          <button className="button" type="button" onClick={load}>
            Try again
          </button>
        </div>
      )}
      {state.status === 'ready' && state.items.length === 0 && <p className={styles.note}>No orders yet.</p>}
      {state.status === 'ready' && state.items.length > 0 && (
        <ul className={styles.list} data-testid="orders">
          {state.items.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </ul>
      )}
      {state.status === 'ready' && state.next !== null && (
        <button className="button" type="button" onClick={loadMore} disabled={loadingMore}>
          Load more
        </button>
      )}
      <NewOrderForm onSaved={added} />
    </section>
  );
}
