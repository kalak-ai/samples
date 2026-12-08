'use client';
import { useState } from 'react';
import type { Order } from '../lib/orders';
import { useSaveOrder } from '../lib/use-save-order';
import styles from './NewOrderForm.module.css';

// A new order. The save button's handler is `handleSave` from lib/use-save-order.ts.
export default function NewOrderForm({ onSaved }: { onSaved: (order: Order) => void }) {
  const [name, setName] = useState('');
  const [total, setTotal] = useState('');
  const { saving, error, handleSave } = useSaveOrder((order) => {
    setName('');
    setTotal('');
    onSaved(order);
  });

  return (
    <form className={styles.form} aria-labelledby="new-order-heading" onSubmit={(e) => e.preventDefault()}>
      <h3 id="new-order-heading">New order</h3>
      <label>
        Order name <input className="field" name="name" value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label>
        Total{' '}
        <input
          className="field"
          name="total"
          type="number"
          min="1"
          value={total}
          onChange={(e) => setTotal(e.target.value)}
          required
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <button
        className="button"
        type="button"
        disabled={saving}
        onClick={() => handleSave({ name, total: Number(total) })}
      >
        {saving ? 'Saving…' : 'Save order'}
      </button>
    </form>
  );
}
