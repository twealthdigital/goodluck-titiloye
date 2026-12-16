import { memo, useCallback, useEffect, useState } from "react";
import { site } from "../data/site.js";
import { useActiveSection, useHeaderState } from "../hooks/useHeaderState.js";
import Logo from "./Logo.jsx";
import Button from "./Button.jsx";

const ids = site.nav.map((n) => n.id);

function Header() {
  const { scrolled, hidden } = useHeaderState();
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  // Escape closes the menu, desktop width closes it, body scroll locks while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    const mq = window.matchMedia("(min-width: 1100px)");
    const onMq = () => mq.matches && close();
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const cls = ["header", scrolled && "is-scrolled", hidden && !open && "is-hidden", open && "is-open"]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={cls}>
        <div className="header__row">
          <Logo name={site.name} />

          <div className="header__bar">
          <nav className="nav" aria-label="Primary">
            <ul className="nav__list">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    className="nav__link"
                    href={`#${item.id}`}
                    aria-current={(active ?? "top") === item.id ? "true" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <Button className="header__cta" href={site.cta.href}>
              {site.cta.label}
            </Button>
            <button
              type="button"
              className="icon-btn burger"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="burger__line" />
              <span className="burger__line" />
            </button>
          </div>
          </div>
        </div>

        <div className="menu" id="mobile-menu" inert={open ? undefined : ""}>
          <ul className="menu__list">
            {site.nav.map((item) => (
              <li key={item.id}>
                <a
                  className="menu__link"
                  href={`#${item.id}`}
                  onClick={close}
                  aria-current={(active ?? "top") === item.id ? "true" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button className="btn--block" href={site.cta.href} onClick={close}>
            {site.cta.label}
          </Button>
        </div>
      </header>
      {open && <div className="scrim" onClick={close} aria-hidden="true" />}
    </>
  );
}

export default memo(Header);
