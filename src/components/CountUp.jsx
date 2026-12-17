import { useEffect, useRef, useState } from "react";

// Counts from 0 to value once, starting when the number is actually on screen.
export default function CountUp({ value, duration = 2200 }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let frame, start;
    const tick = (t) => {
      start ??= t;
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round(value * (1 - (1 - p) ** 2)));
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

  return <span ref={ref} className="count">{n.toLocaleString("en-GB")}</span>;
}
