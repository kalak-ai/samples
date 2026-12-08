'use client';
import { useEffect, useState } from 'react';
import { getOrders, type OrdersPage } from '../lib/api';

// How many orders the first page of GET /api/orders holds: the shop's own way of loading data into a component (a state, filled by an effect).
export default function OrdersSummary() {
  const [orders, setOrders] = useState<OrdersPage | null>(null);
  useEffect(() => {
    getOrders().then(setOrders);
  }, []);
  return <p data-testid="orders-summary">{orders ? `${orders.items.length} orders on the first page` : 'Loading…'}</p>;
}
