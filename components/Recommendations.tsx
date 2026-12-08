'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getRecommendations, type Recommendation } from '../lib/api';

// Products picked for the visitor, from GET /api/recommendations (a call with no contract).
export default function Recommendations() {
  const [picks, setPicks] = useState<Recommendation[]>([]);
  useEffect(() => {
    getRecommendations()
      .then(setPicks)
      .catch(() => setPicks([]));
  }, []);
  if (picks.length === 0) return null;
  return (
    <section aria-labelledby="picks-heading">
      <h2 id="picks-heading">Recommended for you</h2>
      <ul>
        {picks.map((pick) => (
          <li key={pick.slug}>
            <Link href={`/products/${pick.slug}`}>{pick.title}</Link>
            {pick.reason && ` · ${pick.reason}`}
          </li>
        ))}
      </ul>
    </section>
  );
}
