import { useEffect, useRef, useState } from "react";

export default function Loader() {
  const [show, setShow] = useState(true);
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShow(false);
    // The page is prerendered, so the animation may already be done before this script runs
    const anims = ref.current?.getAnimations?.() ?? [];
    Promise.all(anims.map((a) => a.finished)).then(() => setShow(false)).catch(() => {});
    const t = setTimeout(() => setShow(false), 3000); // fallback, e.g. background tab
    return () => clearTimeout(t);
  }, []);

  // Tell the page it is visible now, so things like the counters can start
  useEffect(() => {
    if (!show) window.dispatchEvent(new Event("loader:done"));
  }, [show]);

  if (!show) return null;
  return (
    <div
      ref={ref}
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
