import { useEffect, useRef, useState } from "react";

// Shared by every swipe carousel. Touch uses native swiping with scroll snap. This adds mouse dragging,
// arrows, the position counter and an auto-advance that waits while the carousel is off screen, hovered,
// focused, recently touched, or not actually scrollable (e.g. a desktop layout that shows all cards).
export default function useCarousel(paused = false) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    let x = null, left = 0, moved = false;
    const down = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (el.scrollWidth <= el.clientWidth + 4) return; // nothing to scroll (desktop list)
      x = e.clientX;
      moved = false;
      left = el.scrollLeft;
      el.classList.add("is-dragging");
      e.preventDefault();
    };
    const move = (e) => {
      if (x === null) return;
      if (Math.abs(e.clientX - x) > 6) moved = true;
      el.scrollLeft = left - (e.clientX - x);
    };
    const up = () => {
      x = null;
      el.classList.remove("is-dragging");
    };
    // a drag that ends on an image should not open it
    const click = (e) => {
      if (moved && e.detail > 0) e.stopPropagation();
      moved = false;
    };
    const scroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      const last = el.children.length - 1;
      const step = el.children[1] ? el.children[1].offsetLeft - el.children[0].offsetLeft : 1;
      setIndex(max > 0 && el.scrollLeft >= max - 4 ? last : Math.min(last, Math.round(el.scrollLeft / step)));
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("click", click, true);
    el.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("click", click, true);
      el.removeEventListener("scroll", scroll);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  // Autoslide: waits while off screen, hovered, focused, recently touched or while an image is open
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    let visible = false, hover = false, holdUntil = 0;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.35 });
    io.observe(el);
    const enter = (e) => { if (e.pointerType === "mouse") hover = true; };
    const leave = () => { hover = false; };
    const hold = () => { holdUntil = Date.now() + 7000; };
    const events = ["pointerdown", "touchstart", "touchmove", "touchend", "wheel"];
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    events.forEach((n) => el.addEventListener(n, hold, { passive: true }));
    const id = setInterval(() => {
      if (!visible || hover || document.hidden || Date.now() < holdUntil) return;
      if (el.scrollWidth <= el.clientWidth + 4) return;
      if (el.classList.contains("is-dragging") || el.querySelector(":focus-visible")) return;
      const max = el.scrollWidth - el.clientWidth;
      const step = el.children[1] ? el.children[1].offsetLeft - el.children[0].offsetLeft : el.clientWidth;
      if (el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: step, behavior: "smooth" });
    }, 4000);
    return () => {
      clearInterval(id);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      events.forEach((n) => el.removeEventListener(n, hold));
    };
  }, [paused]);

  const go = (dir) => {
    const el = ref.current;
    const step = el.children[1] ? el.children[1].offsetLeft - el.children[0].offsetLeft : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return { ref, index, go };
}
