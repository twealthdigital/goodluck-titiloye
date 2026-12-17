import { site } from "../data/site.js";
import Button from "./Button.jsx";

export default function About() {
  const { heading, accent, text, focus } = site.about;
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="about__inner">
        <h2 id="about-heading">{heading} <span>{accent}</span></h2>
        <div className="about__body">
          <p>{text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <span key={i} className="about__accent">{part}</span> : part))}</p>
          <Button href={site.cta.href}>{site.cta.label}</Button>
          <img className="about__path" src="/images/growth-path.webp" alt="" width="1200" height="220" loading="lazy" />
        </div>
        <ul className="about__focus">
          {focus.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
