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

const DARK_SECTIONS = "#about, [data-surface='dark']";
const CHECK_EVERY = 90; // ms: the colour flip doesn't need to run on every scroll frame

// One scroll/resize listener and one timer shared by every useOverDark() user (logo + header bar),
// so the layout reads and hit tests run once per tick instead of once per hook per frame.
const watchers = new Set();
let ticking = false, lastRun = 0, timer = 0, sections = null;

const runAll = () => {
  ticking = false;
  lastRun = performance.now();
  sections ??= [...document.querySelectorAll(DARK_SECTIONS)];
  const rects = sections.map((s) => s.getBoundingClientRect());
  for (const w of watchers) w(rects);
};
const schedule = () => {
  if (ticking) return;
  ticking = true;
  const wait = Math.max(0, CHECK_EVERY - (performance.now() - lastRun));
  timer = wait ? setTimeout(() => requestAnimationFrame(runAll), wait) : requestAnimationFrame(runAll);
};
const onResize = () => { sections = null; schedule(); };
const subscribe = (fn) => {
  if (!watchers.size) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
  }
  watchers.add(fn);
  return () => {
    watchers.delete(fn);
    if (!watchers.size) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      clearTimeout(timer);
      ticking = false;
      sections = null;
    }
  };
};

/**
 * True while the element (e.g. the logo) sits over a dark background:
 * the #about section, anything marked data-surface="dark", or any element
 * (a black button, a dark card) whose solid background is dark.
 */
export function useOverDark(ref) {
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const check = (rects) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const y = r.top + r.height / 2;
      const inDarkSection = rects.some((b) => y >= b.top && y <= b.bottom);
      // a few points across the element, so a dark button under part of it still counts
      setOnDark(inDarkSection || [0.2, 0.5, 0.8].some((f) => darkUnder(r.left + r.width * f, y)));
    };
    const unsub = subscribe(check);
    sections ??= [...document.querySelectorAll(DARK_SECTIONS)];
    check(sections.map((s) => s.getBoundingClientRect()));
    return unsub;
  }, [ref]);

  return onDark;
}
