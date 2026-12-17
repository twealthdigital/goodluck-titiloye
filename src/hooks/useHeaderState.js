import { useEffect, useState } from "react";

/** True once the page has scrolled, so the header can go compact. */
export function useHeaderState() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { scrolled };
}

/** Highlights the nav item whose section sits mid-viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);

  return active;
}

/** Reads "rgb(a)" computed colours; returns { a, lum } or null. */
function parseColor(c) {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
  return { a, lum: (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 };
}

const colorCache = new WeakMap();
const bgOf = (el) => {
  let c = colorCache.get(el);
  if (c === undefined) {
    c = parseColor(getComputedStyle(el).backgroundColor);
    colorCache.set(el, c);
  }
  return c;
};

/** True if the first solid background found under this point is dark. */
function darkUnder(x, y) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest(".header, .scrim, .loader")) continue;
    const c = bgOf(el);
    if (c && c.a > 0.5) return c.lum < 0.45;
  }
  return false;
}

/**
 * True while the element (e.g. the logo) sits over a dark background:
 * the #about section, anything marked data-surface="dark", or any element
 * (a black button, a dark card) whose solid background is dark.
 */
export function useOverDark(ref, selector = "#about, [data-surface='dark']") {
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const y = r.top + r.height / 2;
      const inDarkSection = [...document.querySelectorAll(selector)].some((s) => {
        const b = s.getBoundingClientRect();
        return y >= b.top && y <= b.bottom;
      });
      // a few points across the element, so a dark button under part of it still counts
      const dark =
        inDarkSection ||
        [0.2, 0.5, 0.8].some((f) => darkUnder(r.left + r.width * f, y));
      setOnDark(dark);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, selector]);

  return onDark;
}
