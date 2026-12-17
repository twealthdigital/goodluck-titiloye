import { useEffect } from "react";
import { flushSync } from "react-dom";

/**
 * Drag the open menu panel to the right to close it (touch or mouse).
 * The direction is locked after a few pixels, so vertical scrolling is untouched.
 * Styles are written straight to the DOM, so nothing re-renders while dragging.
 */
export function useSwipeToClose(open, close) {
  useEffect(() => {
    if (!open) return;
    const menu = document.getElementById("mobile-menu");
    const header = menu.closest(".header");
    const logo = header.querySelector(".logo");
    const first = logo.querySelector(".logo__first");

    let id = null, x0 = 0, y0 = 0, dx = 0, width = 1, base = 0, v = 0, lastX = 0, lastT = 0;
    let dragging = false, swiped = false, raf = 0;

    const paint = () => {
      raf = 0;
      const p = dx / width;
      menu.style.transform = `translate3d(${dx}px,0,0)`;
      logo.style.transform = `translate3d(${base * (1 - p)}px,0,0)`;
      first.style.color = p > 0.3 ? "var(--ink)" : "";
      const scrim = document.querySelector(".scrim");
      if (scrim) scrim.style.opacity = 1 - p;
    };
    const clear = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      for (const el of [menu, logo]) { el.style.transform = ""; el.style.transition = ""; }
      first.style.color = "";
      const scrim = document.querySelector(".scrim");
      if (scrim) { scrim.style.opacity = ""; scrim.style.animation = ""; }
    };

    const down = (e) => {
      if (id !== null || !e.isPrimary || (e.pointerType === "mouse" && e.button !== 0)) return;
      id = e.pointerId;
      x0 = lastX = e.clientX; y0 = e.clientY; lastT = e.timeStamp;
      dx = v = 0; dragging = swiped = false;
    };
    const move = (e) => {
      if (e.pointerId !== id) return;
      const mx = e.clientX - x0, my = e.clientY - y0;
      if (!dragging) {
        if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
        if (mx <= 0 || Math.abs(my) >= mx) { id = null; return; } // not a right swipe
        dragging = swiped = true;
        menu.setPointerCapture(id);
        width = menu.offsetWidth;
        base = new DOMMatrix(getComputedStyle(logo).transform).m41;
        menu.style.transition = logo.style.transition = "none";
        const scrim = document.querySelector(".scrim");
        if (scrim) scrim.style.animation = "none";
      }
      if (e.timeStamp > lastT) v = (e.clientX - lastX) / (e.timeStamp - lastT);
      lastX = e.clientX; lastT = e.timeStamp;
      dx = Math.min(width, Math.max(0, mx));
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      if (!dragging) return;
      dragging = false;
      const flick = v > 0.4 && e.timeStamp - lastT < 80;
      const shut = e.type === "pointerup" && (flick || (dx > width * 0.35 && v > -0.2));
      clear();
      if (shut) flushSync(close);
    };
    const click = (e) => {
      if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; }
    };
    const noNativeDrag = (e) => e.preventDefault();

    menu.addEventListener("pointerdown", down);
    menu.addEventListener("pointermove", move);
    menu.addEventListener("pointerup", end);
    menu.addEventListener("pointercancel", end);
    menu.addEventListener("click", click, true);
    menu.addEventListener("dragstart", noNativeDrag);
    return () => {
      clear();
      menu.removeEventListener("pointerdown", down);
      menu.removeEventListener("pointermove", move);
      menu.removeEventListener("pointerup", end);
      menu.removeEventListener("pointercancel", end);
      menu.removeEventListener("click", click, true);
      menu.removeEventListener("dragstart", noNativeDrag);
    };
  }, [open, close]);
}
