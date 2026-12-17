import { FaLinkedinIn, FaTelegram, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { FiMail, FiPhone } from "react-icons/fi";
import CountUp from "./CountUp.jsx";
import { site } from "../data/site.js";
import Button from "./Button.jsx";
import CvButton from "./CvButton.jsx";

const icons = { x: FaXTwitter, linkedin: FaLinkedinIn, telegram: FaTelegram, email: FiMail, phone: FiPhone, whatsapp: FaWhatsapp };

export default function Hero() {
  const { alias, role, intro, building, action, socials, stats } = site.hero;
  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div className="hero__title">
        <h1 id="hero-name">{site.name} <span>{alias}</span></h1>
        <p>{role}</p>
      </div>

      <div className="hero__media">
        <picture>
          <source
            type="image/avif"
            srcset="/images/portrait-480.avif 480w, /images/portrait-800.avif 800w, /images/portrait.avif 1280w"
            sizes="(min-width: 900px) 52vw, 100vw"
          />
          <img
            src="/images/portrait-800.webp"
            srcset="/images/portrait-480.webp 480w, /images/portrait-800.webp 800w, /images/portrait.webp 1280w"
            sizes="(min-width: 900px) 52vw, 100vw"
            alt={`Portrait of ${site.name}`}
            width="1280"
            height="1229"
            fetchpriority="high"
            decoding="async"
          />
        </picture>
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
          <a className="hero__view" href={building.href} target="_blank" rel="noreferrer" aria-label={`${building.cta} ${building.name}`}>
            {building.cta}
          </a>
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

      <ul className="hero__socials" aria-label="Social links">
        {socials.map((s) => {
          const Icon = icons[s.icon];
          return (
            <li key={s.icon}>
              <a href={s.href} aria-label={s.label} title={s.label} {...(s.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
                <Icon aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
