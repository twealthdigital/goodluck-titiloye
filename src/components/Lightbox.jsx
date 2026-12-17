import { useEffect, useRef } from "react";

export default function Lightbox({ items, index, onChange, onClose }) {
  const ref = useRef(null);
  const startX = useRef(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const go = (dir) => onChange((index + dir + items.length) % items.length);
  const item = open ? items[index] : null;

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Image viewer"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      {item && (
        <>
          <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close">✕</button>
          <img
            src={item.src}
            alt={`${item.company}: ${item.label}`}
            draggable="false"
            onPointerDown={(e) => {
              startX.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerUp={(e) => {
              const dx = e.clientX - (startX.current ?? e.clientX);
              startX.current = null;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            }}
            onPointerCancel={() => { startX.current = null; }}
          />
          <div className="lightbox__nav">
            <button type="button" onClick={() => go(-1)} aria-label="Previous image">←</button>
            <p>{item.label}<span>{index + 1} / {items.length}</span></p>
            <button type="button" onClick={() => go(1)} aria-label="Next image">→</button>
          </div>
        </>
      )}
    </dialog>
  );
}
