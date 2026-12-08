'use client';
import { useEffect, useState } from 'react';

const clock = (date: Date) => date.toISOString().slice(11, 23);

// The time, written once by the server and again by the browser when the page has loaded,
// so the two differ. It is the only element on the page that does.
export default function RenderedAt({ serverTime }: { serverTime: string }) {
  const [time, setTime] = useState(clock(new Date(serverTime)));
  useEffect(() => setTime(clock(new Date())), []);
  return (
    <p>
      Page time: <time data-testid="rendered-at">{time}</time> UTC
    </p>
  );
}
