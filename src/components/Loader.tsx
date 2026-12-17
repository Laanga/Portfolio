"use client";

import { memo, useEffect, useRef } from "react";
import Image from "next/image";

/**
 * The intro of the main portfolio: a 000→100 counter over the hands of The Creation of Adam,
 * then the blue curtain lifts. `onReveal` fires as it starts lifting (so the page's own
 * entrance plays underneath), `onComplete` once it is gone.
 */
function Loader({ label, onReveal, onComplete }: { label: string; onReveal: () => void; onComplete: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const counter = counterRef.current;
    if (!root || !counter) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    const restore = () => {
      document.body.style.overflow = previousOverflow;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onReveal();
      onComplete();
      restore();
      return;
    }

    const duration = 2150;
    const startedAt = performance.now();
    let frame = 0;
    let fallback = 0;
    let done = false;
    const animations: Animation[] = [];

    const render = (progress: number) => {
      const value = Math.round(progress * 100);
      if (numberRef.current) numberRef.current.textContent = String(value).padStart(3, "0");
      root.setAttribute("aria-valuenow", String(value));
    };

    const finish = () => {
      if (done) return;
      done = true;
      window.clearTimeout(fallback);
      restore();
      onComplete();
    };

    const exit = () => {
      render(1);
      onReveal();
      animations.push(
        counter.animate(
          [
            { transform: "translateY(0)", opacity: 1 },
            { transform: "translateY(-10px)", opacity: 0 },
          ],
          { duration: 300, delay: 60, easing: "cubic-bezier(0.32, 0, 0.67, 0)", fill: "forwards" },
        ),
      );
      const lift = root.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], {
        duration: 950,
        delay: 280,
        easing: "cubic-bezier(0.87, 0, 0.13, 1)",
        fill: "forwards",
      });
      animations.push(lift);
      lift.finished.then(finish, finish);
      fallback = window.setTimeout(finish, 1700);
    };

    const tick = () => {
      const linear = Math.min(1, (performance.now() - startedAt) / duration);
      render(linear * linear * (3 - 2 * linear));
      if (linear >= 1) exit();
      else frame = window.requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
      animations.forEach((a) => a.cancel());
      restore();
    };
  }, [onComplete, onReveal]);

  return (
    <div
      ref={rootRef}
      className="loader"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <div className="mono flex justify-between gap-4 text-white/90">
        <span>ÁLVARO LANGA</span>
        <span>PORTFOLIO / 2026</span>
      </div>
      <div className="loader-stage">
        <div className="loader-art" aria-hidden="true">
          <Image src="/images/myth/hands.png" alt="" width={1600} height={518} unoptimized preload />
        </div>
        <p ref={counterRef} className="loader-counter mono" aria-hidden="true">
          <span ref={numberRef}>000</span>
          <small>%</small>
        </p>
      </div>
    </div>
  );
}

export default memo(Loader);
