import { useEffect, useRef, useState } from "react";
import { site } from "../data/site.js";
import Lightbox from "./Lightbox.jsx";

// Touch uses native swiping with scroll snap. This adds mouse dragging, arrows and the counter.
function useCarousel(paused) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    let x = null, left = 0, moved = false;
    const down = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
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

function ImageSlot({ image, company, onOpen }) {
  return (
    <figure className="slot">
      {image.src && <button type="button" className="slot__open" onClick={onOpen} aria-label={`View ${image.label}`} />}
      {image.src && image.kind === "logo" ? (
        <div className="slot__frame slot__frame--logo">
          <img src={image.src} alt={`${company}: ${image.label}`} width={image.w} height={image.h} loading="lazy" decoding="async" />
        </div>
      ) : image.src ? (
        <img className="slot__frame" src={image.src} alt={`${company}: ${image.label}`} width={image.w} height={image.h} loading="lazy" decoding="async" />
      ) : (
        <div className="slot__frame slot__frame--empty">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <circle cx="9" cy="10" r="1.6" />
            <path d="m21 16-5-5-9 9" />
          </svg>
          <span>Image goes here</span>
        </div>
      )}
      <figcaption>{image.label}</figcaption>
    </figure>
  );
}

export default function Experience() {
  const { heading, accent, text, roles } = site.experience;
  const [viewing, setViewing] = useState(null);
  const { ref, index, go } = useCarousel(viewing !== null);
  const gallery = roles.flatMap((r) => r.images.filter((img) => img.src).map((img) => ({ ...img, company: r.company })));
  return (
    <section id="experience" className="experience" aria-labelledby="experience-heading">
      <div className="experience__inner">
        <header className="experience__head">
          <h2 id="experience-heading">{heading} <span>{accent}</span></h2>
          <p>{text}</p>
        </header>

        <ol className="roles" ref={ref}>
          {roles.map((r) => (
            <li key={r.id} className="role" aria-labelledby={`${r.id}-name`}>
              <div className="role__meta">
                <h3 id={`${r.id}-name`}>{r.company}</h3>
                <p className="role__title">{r.role}</p>
                {r.period && <p className="role__period"><span className="role__dot" aria-hidden="true" />{r.period} · Remote</p>}
              </div>
              <div className="role__body">
                <p className={`role__summary${r.bold ? " role__summary--bold" : ""}`}>{r.summary}</p>
                {r.points.length > 0 && (
                  <ul className="role__points">
                    {r.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
                <div className="role__images">
                  {r.images.filter((img) => img.src).map((img) => <ImageSlot key={img.label} image={img} company={r.company} onOpen={() => setViewing(gallery.findIndex((g) => g.company === r.company && g.label === img.label))} />)}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="roles__nav">
          <span>{String(index + 1).padStart(2, "0")} / {String(roles.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => go(-1)} aria-label="Previous experience">←</button>
          <button type="button" onClick={() => go(1)} aria-label="Next experience">→</button>
        </div>
      </div>
      <Lightbox items={gallery} index={viewing} onChange={setViewing} onClose={() => setViewing(null)} />
    </section>
  );
}
