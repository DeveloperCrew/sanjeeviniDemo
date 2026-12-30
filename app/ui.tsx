import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Languages,
  Menu,
  X,
} from "lucide-react";
import { languages, services, type Language } from "./content";
import { useClinic } from "./clinic";

export function Photo({
  name,
  alt = "",
  className = "",
}: {
  name: string;
  alt?: string;
  className?: string;
}) {
  return (
    <img
      className={className}
      src={"/images/" + name + ".webp"}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
export function Arrow() {
  return (
    <span className="arrow">
      <ArrowRight size={20} strokeWidth={1.45} />
    </span>
  );
}
export function Action({
  children,
  onClick,
  href,
  external = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      {children}
      <Arrow />
    </>
  );
  return href ? (
    <a
      className="action"
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {content}
    </a>
  ) : (
    <button type="button" className="action" onClick={onClick}>
      {content}
    </button>
  );
}
export function Brand() {
  const { clinic } = useClinic();
  return (
    <a href="#top" className="brand">
      <img src="/images/mark.svg" width="27" height="27" alt="" />
      <span>{clinic}</span>
    </a>
  );
}
export function Heading({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{label}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}
export function LanguagePicker({ anchor = "" }: { anchor?: string }) {
  const { language, changeLanguage } = useClinic();
  const picker = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (event: Event) => {
      const el = picker.current;
      if (el?.open && !el.contains(event.target as Node)) el.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);
  function close() {
    if (!picker.current) return;
    picker.current.open = false;
    picker.current.querySelector("summary")?.focus({ preventScroll: true });
  }
  return (
    <details
      className="language"
      ref={picker}
      // The browser can toggle the native open attribute before React loads.
      suppressHydrationWarning
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <summary aria-label={"Language · " + languages[language]}>
        <Languages size={18} />
        {languages[language]} <ChevronDown size={12} />
      </summary>
      <div className="language-options">
        {(Object.keys(languages) as Language[]).map((lang) => {
          const params = new URLSearchParams({ lang });
          return (
            <a
              key={lang}
              href={"?" + params + anchor}
              lang={lang}
              hrefLang={lang}
              aria-current={language === lang ? "true" : undefined}
              onClick={(event) => {
                if (
                  event.ctrlKey ||
                  event.metaKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                changeLanguage(lang);
                close();
              }}
            >
              {languages[lang]}
              {language === lang && <Check size={16} />}
            </a>
          );
        })}
      </div>
    </details>
  );
}
export function Header() {
  const { t, ix, links, book, setSheet } = useClinic();
  const [menu, setMenu] = useState(false),
    [dropdown, setDropdown] = useState(false);
  const bar = useRef<HTMLElement>(null);
  function collapse() {
    setMenu(false);
    setDropdown(false);
  }
  useEffect(() => {
    const outside = (event: Event) => {
      if (!bar.current?.contains(event.target as Node)) collapse();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") collapse();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <header className="header" ref={bar}>
      <div className="wrap bar">
        <div onClick={collapse} className="brand-wrap">
          <Brand />
        </div>
        <nav id="navigation" className={menu ? "visible" : ""}>
          <button
            className="mobile-only menu-book"
            onClick={() => {
              collapse();
              book();
            }}
          >
            {t.book_wa}
            <ArrowRight size={18} />
          </button>
          <div className="dropdown">
            <div className="nav-treatment">
              <a href="#services" onClick={collapse}>
                {t.nav_services}
              </a>
              <button
                aria-label={t.nav_services}
                aria-expanded={dropdown}
                onClick={() => setDropdown(!dropdown)}
              >
                <ChevronDown size={13} />
              </button>
            </div>
            {dropdown && (
              <div className="submenu">
                {services.map(([title], item) => (
                  <button
                    key={item}
                    onClick={() => {
                      collapse();
                      setSheet({ kind: "treatment", item });
                    }}
                  >
                    {title[ix]}
                  </button>
                ))}
              </div>
            )}
          </div>
          {(
            [
              "doctors",
              "rates",
              "rights",
              "visit",
              "bill",
              "inside",
              "faq",
            ] as const
          ).map((key) => (
            <a
              key={key}
              className={
                ["bill", "inside", "faq"].includes(key) ? "mobile-only" : ""
              }
              href={"#" + key}
              onClick={collapse}
            >
              {links[key]}
            </a>
          ))}
        </nav>
        <div className="actions">
          <LanguagePicker />
          <Action
            onClick={() => {
              collapse();
              book();
            }}
          >
            {t.book}
          </Action>
          <button
            className="hamburger"
            aria-expanded={menu}
            aria-controls="navigation"
            aria-label="Menu"
            onClick={() => {
              setMenu(!menu);
              setDropdown(false);
            }}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function Hero() {
  const { t, book } = useClinic();
  const split = t.h1.indexOf(". ") + 1;
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          {t.h1.slice(0, split)}
          <br />
          {t.h1.slice(split).trim()}
        </h1>
        <p>{t.lead}</p>
        <div className="hero-actions">
          <button onClick={() => book()}>{t.book_wa}</button>
          <a href="#rates">{t.see_rates}</a>
        </div>
      </div>
      <div className="portrait">
        <img src="/images/hero.png" fetchPriority="high" alt="" />
      </div>
    </section>
  );
}
