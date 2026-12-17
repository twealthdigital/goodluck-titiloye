import { useEffect, useState } from "react";

export default function Loader() {
  const [show, setShow] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Fallback in case animationend never fires (e.g. the tab is in the background)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 4500);
    return () => clearTimeout(t);
  }, []);

  // Tell the page it is visible now, so things like the counters can start
  useEffect(() => {
    if (!show) window.dispatchEvent(new Event("loader:done"));
  }, [show]);

  if (!show) return null;
  return (
    <div
      className="loader"
      aria-hidden="true"
      onAnimationEnd={(e) => e.animationName === "loader-up" && setShow(false)}
    >
      <p className="loader__name">
        <span>Goodluck</span> <span>Titiloye</span>
      </p>
    </div>
  );
}
