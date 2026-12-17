import { useEffect, useRef } from "react";

// Counts from 0 to value once, starting when the number is actually on screen.
// The number is written straight into the DOM, so nothing re-renders during the count.
export default function CountUp({ value, duration = 2200 }) {
  const ref = useRef(null);

  useEffect(() => {
    let frame, start;
    const tick = (t) => {
      start ??= t;
      const p = Math.min((t - start) / duration, 1);
      ref.current.textContent = Math.round(value * (1 - (1 - p) ** 2)).toLocaleString("en-GB");
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      frame = requestAnimationFrame(tick);
    });
    const begin = () => seen.observe(ref.current);
    if (document.querySelector(".loader")) window.addEventListener("loader:done", begin, { once: true });
    else begin();
    return () => {
      window.removeEventListener("loader:done", begin);
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return <span ref={ref} className="count">0</span>;
}
