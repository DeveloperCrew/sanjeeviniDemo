import { Clock3, MapPin, Phone } from "lucide-react";
import { directions } from "../_data/clinic";
import { services } from "../_data/services";
import { useClinic } from "../_lib/clinic-context";
import { Brand } from "./shared";

export function Footer() {
  const { clinic, t, language, links, setSheet, book } = useClinic();
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>{t.lead}</p>
          </div>
          <div>
            <small>{t.navServices}</small>
            {services.map(({ title }, item) => (
              <button
                key={item}
                onClick={() => setSheet({ kind: "treatment", item })}
              >
                {title[language]}
              </button>
            ))}
          </div>
          <div>
            <small>{clinic}</small>
            {Object.entries(links).map(([id, label]) => (
              <a href={"#" + id} key={id}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <small>{t.navVisit}</small>
            <a href={directions} target="_blank" rel="noopener noreferrer">
              <MapPin />
              {t.address}
            </a>
            <span>
              <Clock3 />
              {t.weekdays}
              <br />
              {t.hoursShort}
              <br />
              {t.sunday} · 10:00 – 1:00
            </span>
            <button onClick={() => book()}>
              <Phone />
              {t.bookWhatsApp}
            </button>
          </div>
        </div>
        <div className="fine">
          <span>
            © 2027 {clinic}. {t.emergency}
          </span>
          <span>
            {t.siteCredit} <a href="https://www.sozoq.in/">SOZOQ</a>.
          </span>
        </div>
      </div>
      <div className="wordmark" aria-hidden="true">
        {clinic.split(" ")[0]}
      </div>
    </footer>
  );
}
