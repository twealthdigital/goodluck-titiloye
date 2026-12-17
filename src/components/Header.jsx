import { memo, useCallback, useEffect, useRef, useState } from "react";
import { FaLinkedinIn, FaTelegram, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { FiMail, FiPhone } from "react-icons/fi";
import { site } from "../data/site.js";
import { useActiveSection, useHeaderState, useOverDark } from "../hooks/useHeaderState.js";
import { useSwipeToClose } from "../hooks/useSwipeToClose.js";
import Logo from "./Logo.jsx";
import NavList from "./NavList.jsx";
import Button from "./Button.jsx";

const ids = site.nav.map((n) => n.id);
const icons = { x: FaXTwitter, linkedin: FaLinkedinIn, telegram: FaTelegram, email: FiMail, phone: FiPhone, whatsapp: FaWhatsapp };

function Header() {
  const { scrolled } = useHeaderState();
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const barRef = useRef(null);
  const onDark = useOverDark(barRef);

  const close = useCallback(() => setOpen(false), []);
  useSwipeToClose(open, close);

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

  const cls = ["header", scrolled && "is-scrolled", open && "is-open", onDark && "is-on-dark"]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={cls}>
        <div className="header__row">
          <Logo name={site.name} />

          <div className="header__bar" ref={barRef}>
          <nav className="nav" aria-label="Primary">
            <NavList items={site.nav} current={active ?? "top"} />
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
          {/* white copy of the logo, clipped to the panel so the part over the black shows white */}
          <div className="menu__ghost" aria-hidden="true">
            <span className="logo logo--ghost">
              <span className="logo__first">{site.name.split(" ")[0]}</span>{" "}
              <span className="logo__last">{site.name.split(" ").slice(1).join(" ")}</span>
            </span>
          </div>
          <div className="menu__body">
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
          <div className="menu__socials">
            <p>Connect</p>
            <ul aria-label="Social links">
              {site.hero.socials.map((s) => {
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
          </div>
          </div>
        </div>
      </header>
      {open && <div className="scrim" onClick={close} aria-hidden="true" />}
    </>
  );
}

export default memo(Header);
