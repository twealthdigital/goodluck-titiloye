import { site } from "../data/site.js";
import Button from "./Button.jsx";

export default function Footer() {
  const { heading, accent, text, buttons } = site.footer;
  return (
    <footer id="contact" className="footer" data-surface="dark">
      <div className="footer__inner">
        <div className="footer__top">
          <h2>{heading} <span>{accent}</span></h2>
          <p>{text}</p>
          <div className="footer__buttons">
            {buttons.map((b) => (
              <Button key={b.href} href={b.href} target="_blank" rel="noreferrer">{b.label}</Button>
            ))}
          </div>
        </div>
        <div className="footer__cols">
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {site.nav.map((n) => (
                <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h3>Connect</h3>
            <ul>
              {site.hero.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} {...(s.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Building</h3>
            <ul>
              {site.ventures.items.map((v) => (
                <li key={v.name}><a href={v.website} target="_blank" rel="noreferrer">{v.name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="footer__name" aria-hidden="true">Goodluck <span>Titiloye</span></p>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {site.name}. Lagos, Nigeria.</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
