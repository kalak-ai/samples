import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "../components/Button";
import { Carousel } from "../components/Carousel";
import { LottiePlayer } from "../components/LottiePlayer";

function minutesAgo(since: number) {
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.round((Date.now() - since) / 60000), "minute");
}

export function Animations() {
  const [moved, setMoved] = useState(false);
  const [messageShown, setMessageShown] = useState(true);
  const [since] = useState(() => Date.now() - 5 * 60 * 1000);
  const [label, setLabel] = useState(() => minutesAgo(since));
  const [ticks, setTicks] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const hide = setTimeout(() => setMessageShown(false), 3000);
    const relabel = setInterval(() => setLabel(minutesAgo(since)), 30000);
    const worker = new Worker(new URL("../workers/ticker.ts", import.meta.url), { type: "module" });
    worker.onmessage = (event: MessageEvent<number>) => setTicks(event.data);

    let frame = 0;
    const draw = (time: number) => {
      const ctx = canvas.current?.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, 200, 100);
        ctx.fillStyle = "#2563eb";
        ctx.beginPath();
        ctx.arc(100 + Math.sin(time / 500) * 80, 50, 12, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      clearTimeout(hide);
      clearInterval(relabel);
      worker.terminate();
      cancelAnimationFrame(frame);
    };
  }, [since]);

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold">Animations</h1>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-2">
          <h2 className="font-semibold">A 1-second keyframe animation</h2>
          <div className="size-12 rounded bg-primary animate-turn" />
        </div>
        <div className="space-y-2">
          <h2 className="font-semibold">A transition</h2>
          <div className={`size-12 rounded bg-primary transition-transform duration-500 ${moved ? "translate-x-24" : ""}`} />
          <Button variant="secondary" onClick={() => setMoved(!moved)}>Move the box</Button>
        </div>
        <div className="space-y-2">
          <h2 className="font-semibold">Timers</h2>
          {messageShown && <p>This message hides after 3 seconds</p>}
          <p>Updated <time>{label}</time></p>
          <p>Worker ticks: {ticks}</p>
        </div>
        <div className="space-y-2">
          <h2 className="font-semibold">Drawn on each frame</h2>
          <canvas ref={canvas} width={200} height={100} className="border border-line" />
        </div>
        <div className="space-y-2">
          <h2 className="font-semibold">A video</h2>
          <video src="/media/clip.webm" autoPlay muted loop playsInline width={320} height={180} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Moved by script</h2>
        <motion.div
          className="size-12 rounded-full bg-primary"
          animate={{ x: [0, 120, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <Carousel />
        <LottiePlayer src="/animations/bouncing-dot.json" />
      </section>
    </div>
  );
}
