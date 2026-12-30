import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { services } from "../_data/services";
import { useClinic } from "../_lib/clinic-context";
import { Action, Brand } from "./shared";
import { LanguagePicker } from "./language-picker";

export function Header() {
  const { t, language, links, book, setSheet } = useClinic();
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
            {t.bookWhatsApp}
            <ArrowRight size={18} />
          </button>
          <div className="dropdown">
            <div className="nav-treatment">
              <a href="#services" onClick={collapse}>
                {t.navServices}
              </a>
              <button
                aria-label={t.navServices}
                aria-expanded={dropdown}
                onClick={() => setDropdown(!dropdown)}
              >
                <ChevronDown size={13} />
              </button>
            </div>
            {dropdown && (
              <div className="submenu">
                {services.map(({ title }, item) => (
                  <button
                    key={item}
                    onClick={() => {
                      collapse();
                      setSheet({ kind: "treatment", item });
                    }}
                  >
                    {title[language]}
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
