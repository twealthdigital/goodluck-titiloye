import { useState } from "react";
import { site } from "../data/site.js";
import useCarousel from "../hooks/useCarousel.js";
import Lightbox from "./Lightbox.jsx";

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
