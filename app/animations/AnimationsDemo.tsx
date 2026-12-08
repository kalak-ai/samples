'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './animations.module.css';

const minutesAgo = (since: number) => `${Math.round((Date.now() - since) / 60000)} minutes ago`;

// Each kind of thing that moves on a page: a keyframe animation, a transition, timers, a canvas drawn on
// every frame, a timer in a worker, and a video.
export default function AnimationsDemo() {
  const [messageShown, setMessageShown] = useState(true);
  const [moved, setMoved] = useState(false);
  const [ticks, setTicks] = useState(0);
  const [ago, setAgo] = useState('');
  const frames = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const since = Date.now() - 5 * 60 * 1000;
    setAgo(minutesAgo(since));
    const relabelTimer = setInterval(() => setAgo(minutesAgo(since)), 30000);
    const hideTimer = setTimeout(() => setMessageShown(false), 3000);

    const worker = new Worker('/clock-worker.js');
    worker.onmessage = (event) => setTicks(event.data);

    const canvas = frames.current;
    if (!canvas) return undefined;
    const context = canvas.getContext('2d');
    let count = 0;
    let frame = 0;
    const draw = (time: number) => {
      count += 1;
      canvas.dataset.frames = String(count);
      if (context) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = '#c47f3d';
        const x = (Math.sin(time / 500) + 1) * ((canvas.width - 20) / 2);
        context.fillRect(x, 20, 20, 20);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      clearTimeout(hideTimer);
      clearInterval(relabelTimer);
      cancelAnimationFrame(frame);
      worker.terminate();
    };
  }, []);

  return (
    <div className={styles.animations}>
      <section>
        <h2>A keyframe animation</h2>
        <div className={`${styles.spinner} spin`} data-testid="spinner" aria-label="Loading"></div>
      </section>
      <section>
        <h2>A transition</h2>
        <button className="button" type="button" onClick={() => setMoved(!moved)}>
          Move the box
        </button>
        <div className={`${styles.slideBox} ${moved ? styles.moved : ''}`} data-testid="slide-box"></div>
      </section>
      <section>
        <h2>A timer</h2>
        {messageShown && <p data-testid="timed-message">This message hides after 3 seconds</p>}
        <p>
          Updated <span data-testid="ago">{ago}</span>
        </p>
        <p>
          Worker ticks: <span data-testid="worker-ticks">{ticks}</span>
        </p>
      </section>
      <section>
        <h2>A canvas drawn on every frame</h2>
        <canvas ref={frames} data-testid="frames" width="240" height="60" data-frames="0"></canvas>
      </section>
      <section>
        <h2>A video</h2>
        <video src="/media/sample.webm" autoPlay muted loop playsInline width="320" height="180" />
      </section>
    </div>
  );
}
