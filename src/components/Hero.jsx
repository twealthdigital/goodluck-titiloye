import { FaLinkedinIn, FaTelegram, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { FiMail, FiPhone } from "react-icons/fi";
import CountUp from "./CountUp.jsx";
import { site } from "../data/site.js";
import Button from "./Button.jsx";
import CvButton from "./CvButton.jsx";

const icons = { x: FaXTwitter, linkedin: FaLinkedinIn, telegram: FaTelegram, email: FiMail, phone: FiPhone, whatsapp: FaWhatsapp };

export default function Hero() {
  const { alias, role, intro, photo, building, action, socials, stats } = site.hero;
  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div className="hero__title">
        <h1 id="hero-name">{site.name} <span>{alias}</span></h1>
        <p>{role}</p>
      </div>

      <div className="hero__media">
        <img src={photo} alt={`Portrait of ${site.name}`} width="1280" height="1229" />
        <dl className="hero__float">
          {stats.slice(0, 3).map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd><CountUp value={s.value} /><span>{s.suffix}</span></dd>
            </div>
          ))}
        </dl>
        <div className="hero__glass">
          <span>{building.label}</span>
          <strong>{building.name}</strong>
          <p>{building.text}</p>
        </div>
      </div>

      <div className="hero__about">
        <p>
          {intro.split(/(go-to-market)/).map((part, i) => (i % 2 ? <span key={i} className="hero__accent">{part}</span> : part))}
        </p>
      </div>

      <div className="hero__actions">
        <CvButton label="Download CV" />
        <Button href={action.href} icon={false}>{action.label}</Button>
      </div>

      <dl className="hero__stats">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd><CountUp value={s.value} /><span>{s.suffix}</span></dd>
          </div>
        ))}
      </dl>

      <div className="hero__socials-wrap">
        <ul className="hero__socials" aria-label="Social links">
          {/* second copy only feeds the seamless marquee on small screens */}
          {[0, 1].flatMap((copy) =>
            socials.map((s) => {
              const Icon = icons[s.icon];
              const dup = copy === 1;
              return (
                <li key={`${copy}-${s.icon}`} className={dup ? "is-dup" : undefined} aria-hidden={dup || undefined}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    title={s.label}
                    tabIndex={dup ? -1 : undefined}
                    {...(s.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </section>
  );
}
