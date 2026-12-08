'use client';
import { useEffect, useState } from 'react';

const warnBefore = 5 * 60 * 1000;

// Five minutes before the session ends, a timer shows "Your session expires in 5 minutes".
export default function SessionNotice({ expires }: { expires: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShown(true), Math.max(0, Date.parse(expires) - warnBefore - Date.now()));
    return () => clearTimeout(timer);
  }, [expires]);
  if (!shown) return null;
  return (
    <p role="alert" data-testid="session-notice">
      Your session expires in 5 minutes
    </p>
  );
}
