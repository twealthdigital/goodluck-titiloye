import { useEffect, useRef, useState } from "react";

const CLOSE_MS = 240;

export default function Lightbox({ items, index, onChange, onClose }) {
  const ref = useRef(null);
  const stage = useRef(null);
  const track = useRef(null);
  const drag = useRef({ id: null, x: 0, y: 0, dx: 0, v: 0, lastX: 0, lastT: 0, active: false, moved: false });
  const closing = useRef(false);
  const [isClosing, setClosing] = useState(false);
  const open = index !== null;
  const last = items.length - 1;

  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // slide the sheet back down before really closing
  const requestClose = () => {
    if (closing.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return onClose();
    closing.current = true;
    setClosing(true);
    setTimeout(() => { closing.current = false; setClosing(false); onClose(); }, CLOSE_MS);
  };
  const closeRef = useRef(requestClose);
  closeRef.current = requestClose;

  useEffect(() => {
    const d = ref.current;
    const cancel = (e) => { e.preventDefault(); closeRef.current(); }; // Esc
    d.addEventListener("cancel", cancel);
    return () => d.removeEventListener("cancel", cancel);
  }, []);

  const go = (dir) => {
    const next = index + dir;
    if (next >= 0 && next <= last) onChange(next);
  };

  const setDx = (px) => track.current.style.setProperty("--dx", `${px}px`);

  const down = (e) => {
    const s = drag.current;
    if (s.id !== null || !e.isPrimary || (e.pointerType === "mouse" && e.button !== 0)) return;
    s.id = e.pointerId; s.x = s.lastX = e.clientX; s.y = e.clientY; s.lastT = e.timeStamp;
    s.dx = s.v = 0; s.active = s.moved = false;
  };
  const move = (e) => {
    const s = drag.current;
    if (e.pointerId !== s.id) return;
    const mx = e.clientX - s.x, my = e.clientY - s.y;
    if (!s.active) {
      if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
      if (Math.abs(my) > Math.abs(mx)) { s.id = null; return; } // vertical gesture, leave it alone
      s.active = s.moved = true;
      stage.current.setPointerCapture(s.id);
      track.current.classList.add("is-dragging");
    }
    if (e.timeStamp > s.lastT) s.v = (e.clientX - s.lastX) / (e.timeStamp - s.lastT);
    s.lastX = e.clientX; s.lastT = e.timeStamp;
    // soft resistance at the first and last image
    const edge = (index === 0 && mx > 0) || (index === last && mx < 0);
    s.dx = edge ? mx * 0.3 : mx;
    setDx(s.dx);
  };
  const up = (e) => {
    const s = drag.current;
    if (e.pointerId !== s.id) return;
    s.id = null;
    if (!s.active) return;
    s.active = false;
    track.current.classList.remove("is-dragging");
    const width = stage.current.offsetWidth;
    const flick = Math.abs(s.v) > 0.4;
    let dir = 0;
    if (e.type === "pointerup" && (Math.abs(s.dx) > width * 0.2 || flick)) dir = (flick ? s.v : s.dx) < 0 ? 1 : -1;
    setDx(0);
    if (dir) go(dir); // s.moved stays true until the next pointerdown, so the click that follows a drag can't close the viewer
  };

  const item = open ? items[index] : null;

  return (
    <dialog
      ref={ref}
      className={`lightbox${isClosing ? " is-closing" : ""}`}
      aria-label="Image viewer"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && requestClose()}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      {item && (
        <>
          <button type="button" className="lightbox__close" onClick={requestClose} aria-label="Close">✕</button>
          <div
            className="lightbox__stage"
            ref={stage}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onClick={(e) => { if (e.target.tagName !== "IMG" && !drag.current.moved) requestClose(); }}
          >
            <div className="lightbox__track" ref={track} style={{ "--i": index }}>
              {items.map((it, i) => (
                <div className="lightbox__slide" key={`${it.company}-${it.label}`} aria-hidden={i === index ? undefined : "true"}>
                  {Math.abs(i - index) <= 1 && (
                    <img src={it.src} alt={`${it.company}: ${it.label}`} draggable="false" decoding="async" />
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="lightbox__nav">
            <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous image">←</button>
            <p>{item.label}<span>{index + 1} / {items.length}</span></p>
            <button type="button" onClick={() => go(1)} disabled={index === last} aria-label="Next image">→</button>
          </div>
        </>
      )}
    </dialog>
  );
}
