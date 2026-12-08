'use client';
import { useEffect, useState } from 'react';

// Reads the live stream GET /api/stream (server-sent events), which sends a value every second.
// When the stream drops, the browser reconnects by itself and this shows "Reconnecting…".
export default function LiveVisitors() {
  const [visitors, setVisitors] = useState<number | null>(null);
  const [state, setState] = useState<'connecting' | 'live' | 'reconnecting'>('connecting');

  useEffect(() => {
    const source = new EventSource('/api/stream');
    source.onopen = () => setState('live');
    source.onmessage = (event) => {
      setState('live');
      setVisitors((JSON.parse(event.data) as { visitors: number }).visitors);
    };
    source.onerror = () => setState('reconnecting');
    return () => source.close();
  }, []);

  return (
    <p data-testid="live-visitors" data-state={state}>
      {state === 'reconnecting' ? 'Reconnecting…' : `Visitors now: ${visitors ?? '…'}`}
    </p>
  );
}
