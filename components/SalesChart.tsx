'use client';
import { useEffect, useRef } from 'react';
import styles from './SalesChart.module.css';

// Sales of each product this month, drawn as a bar chart on a <canvas>.
export const sales = [
  { label: 'Mug', count: 42 },
  { label: 'Apron', count: 27 },
  { label: 'Board', count: 18 },
  { label: 'Kettle', count: 9 },
];

export default function SalesChart() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;
    const { width, height } = element;
    const most = Math.max(...sales.map((s) => s.count));
    const slot = width / sales.length;
    context.clearRect(0, 0, width, height);
    context.font = '12px sans-serif';
    context.textAlign = 'center';
    sales.forEach((s, i) => {
      const bar = Math.round((s.count / most) * (height - 24));
      context.fillStyle = '#c47f3d';
      context.fillRect(i * slot + 10, height - 16 - bar, slot - 20, bar);
      context.fillStyle = '#4b5d52';
      context.fillText(s.label, i * slot + slot / 2, height - 2);
    });
    element.dataset.drawn = 'true';
  }, []);
  return (
    <figure className={styles.chart}>
      <canvas ref={canvas} width="240" height="120" aria-label="Sales this month, by product" />
      <figcaption>Sales this month</figcaption>
    </figure>
  );
}
