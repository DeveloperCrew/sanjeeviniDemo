import { useEffect, useRef } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { languages, type Language } from "../_data/translations";
import { useClinic } from "../_lib/clinic-context";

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
