import { useEffect, useRef, useState } from "react";
import { site } from "../data/site.js";
import Button from "./Button.jsx";

// On phones the capability cards are a swipe carousel (native touch scrolling with snap).
// The dots just follow the scroll position.
function Capabilities({ items }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const onScroll = () => {
      const last = el.children.length - 1;
      const step = el.children[1] ? el.children[1].offsetLeft - el.children[0].offsetLeft : 1;
      const max = el.scrollWidth - el.clientWidth;
      setIndex(max > 0 && el.scrollLeft >= max - 4 ? last : Math.min(last, Math.round(el.scrollLeft / step)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ul className="venture__stages" ref={ref}>
        {items.map((c) => (
          <li key={c.title}>
            <p>{c.title}</p>
            <small>{c.text}</small>
          </li>
        ))}
      </ul>
      <div className="venture__dots" aria-hidden="true">
        {items.map((c, i) => <span key={c.title} className={i === index ? "is-on" : ""} />)}
      </div>
    </>
  );
}

export default function Ventures() {
  const { heading, accent, items } = site.ventures;
  return (
    <section id="ventures" className="ventures" aria-labelledby="ventures-heading">
      <div className="ventures__inner">
        <h2 id="ventures-heading">{heading} <span>{accent}</span></h2>
        {items.map((v) => (
          <article key={v.name} className="venture">
            <div className="venture__main">
              <p className="venture__role">{v.role}</p>
              <h3>{v.name}</h3>
              <p className="venture__tagline">{v.tagline}</p>
              {v.paragraphs.map((t) => <p key={t} className="venture__text">{t}</p>)}
              <p className="venture__label">{v.visionLabel}</p>
              {v.vision.map((t) => <p key={t} className="venture__text venture__vision">{t}</p>)}
              <div className="venture__actions">
                <Button href={v.website} target="_blank" rel="noreferrer" icon={false}>Visit website</Button>
                {v.links.map((l) => (
                  <a key={l.href} className="venture__link" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                ))}
              </div>
            </div>
            <div className="venture__caps">
              <p className="venture__label">{v.capabilitiesLabel}</p>
              <Capabilities items={v.capabilities} />
            </div>
            <div className="venture__flowwrap">
              <p className="venture__label">{v.flowLabel}</p>
              <ol className="venture__flow">
                {v.flow.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
