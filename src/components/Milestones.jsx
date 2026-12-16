import { site } from "../data/site.js";

export default function Milestones() {
  const { heading, accent, items } = site.milestones;
  return (
    <section id="milestones" className="milestones" aria-labelledby="milestones-heading">
      <div className="milestones__inner">
        <h2 id="milestones-heading">{heading} <span>{accent}</span></h2>
        <ol className="path">
          {items.map((m, i) => (
            <li key={m.title} className={`stone${i === items.length - 1 ? " stone--now" : ""}`}>
              <span className="stone__pin" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <article className="stone__card">
                <p className="stone__date">{m.date}</p>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
