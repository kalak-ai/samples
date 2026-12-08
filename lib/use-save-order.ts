'use client';
import { useState } from 'react';
import { saveOrder } from './api';
import type { NewOrder, Order } from './orders';

// The save button's click handler, kept apart from the form that uses it. While the order is being sent,
// `saving` is true and the button is disabled.
export function useSaveOrder(onSaved: (order: Order) => void) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave(draft: NewOrder) {
    setSaving(true);
    setError(null);
    try {
      onSaved(await saveOrder(draft));
    } catch {
      setError('The order could not be saved.');
    } finally {
      setSaving(false);
    }
  }

  return { saving, error, handleSave };
}
