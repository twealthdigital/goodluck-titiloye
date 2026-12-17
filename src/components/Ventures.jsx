import { site } from "../data/site.js";
import Button from "./Button.jsx";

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
              <p className="venture__text">{v.text}</p>
              {v.vision && <p className="venture__vision">{v.vision}</p>}
              <div className="venture__actions">
                <Button href={v.website} target="_blank" rel="noreferrer" icon={false}>Visit website</Button>
                {v.links.map((l) => (
                  <a key={l.href} className="venture__link" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                ))}
              </div>
            </div>
            <ul className="venture__stages" aria-label={`${v.name} capabilities`}>
              {v.milestones.map((m) => (
                <li key={m.title}>
                  <span>{m.status}</span>
                  <p>{m.title}</p>
                  <small>{m.text}</small>
                </li>
              ))}
            </ul>
            {v.flow && (
              <div className="venture__flowwrap">
                <p className="venture__flowlabel">How it works</p>
                <ol className="venture__flow">
                  {v.flow.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
