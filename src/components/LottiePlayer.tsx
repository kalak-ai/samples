import { useEffect, useRef } from "react";

// Plays a Lottie file from public/animations/. The player is loaded only when it is shown.
export function LottiePlayer({ src }: { src: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop = () => {};
    let gone = false;
    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (gone || !box.current) return;
      const animation = lottie.loadAnimation({ container: box.current, renderer: "svg", loop: true, autoplay: true, path: src });
      stop = () => animation.destroy();
    });
    return () => {
      gone = true;
      stop();
    };
  }, [src]);
  return <div ref={box} className="size-30" aria-label="Bouncing dot" />;
}
