import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Clock3,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { Action, Brand, Heading, Photo } from "./ui";
import { useClinic } from "./clinic";
import { services } from "./content";

function Controls({
  prev,
  next,
  first,
  last,
}: {
  prev: () => void;
  next: () => void;
  first?: boolean;
  last?: boolean;
}) {
  return (
    <div className="controls">
      <button aria-label="Previous" disabled={first} onClick={prev}>
        <ArrowLeft />
      </button>
      <button aria-label="Next" disabled={last} onClick={next}>
        <ArrowRight />
      </button>
    </div>
  );
}
export function Rights() {
  const { t, clinic } = useClinic();
  const rights = [
    { title: t.r1, photo: "care" },
    { title: t.r2, photo: "visit" },
    { title: t.r3, photo: "checkup" },
    { title: t.r4, photo: "team" },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ first: true, last: false });
  function slide(direction: number) {
    const el = ref.current!;
    el.scrollBy({
      left:
        direction *
        ((el.children[1] as HTMLElement).offsetLeft -
          (el.children[0] as HTMLElement).offsetLeft),
      behavior: "smooth",
    });
  }
  return (
    <section id="rights" className="wrap space">
      <Heading label={t.nav_rights} title={t.rights_h}>
        <Controls prev={() => slide(-1)} next={() => slide(1)} {...edge} />
      </Heading>
      <div
        className="stories"
        ref={ref}
        onScroll={(e) => {
          const el = e.currentTarget;
          setEdge({
            first: el.scrollLeft < 2,
            last: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
          });
        }}
      >
        {rights.map(({ title, photo }) => (
          <article key={photo} className="story photo-story">
            <Photo
              name={photo}
              className={photo === "team" ? "records-photo" : ""}
            />
            <span className="doctor-tag">
              <ShieldCheck size={17} />
              {t.nav_rights}
            </span>
            <h3>{title}</h3>
            <div>
              <strong>{clinic}</strong>
              <small>{t.place}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
const directions =
  "https://www.google.com/maps/search/?api=1&query=Pune%2C+Maharashtra";
export function Location() {
  const { clinic, t, notify, book } = useClinic();
  const [index, setIndex] = useState(0);
  const photos = [
    "clinic",
    "room-consult",
    "room-exam",
    "lab",
    "kids",
    "checkup",
  ];
  const caption = [t.in_h, t.g1, t.g2, t.g3, t.g4, t.g5][index];
  return (
    <section id="visit" className="wrap space location">
      <Heading label={t.nav_visit} title={t.visit_h}>
        <p>{t.addr}</p>
      </Heading>
      <div className="location-grid">
        <div className="gallery" id="inside">
          <Photo key={index} name={photos[index]} alt={caption} />
          <div>
            <span aria-live="polite">{caption}</span>
            <Controls
              prev={() => setIndex((index + 5) % 6)}
              next={() => setIndex((index + 1) % 6)}
            />
          </div>
        </div>
        <div className="location-details">
          <a
            className="map"
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>
              {clinic}
              <small>{t.place}</small>
            </span>
            <span>
              <MapPin size={14} />
              {t.dir}
            </span>
          </a>
          <div className="address">
            <h3>{t.addr}</h3>
            <p>
              <Clock3 size={18} />
              <span>
                {t.wk} · 9:00 – 1:00, 5:00 – 9:00
                <br />
                {t.sun} · 10:00 – 1:00
              </span>
            </p>
            <p>
              <Phone size={18} />
              {t.em}
            </p>
            <div>
              <Action href={directions} external>
                {t.dir}
              </Action>
              <button className="text-link" onClick={() => book()}>
                {t.book}
              </button>
              <button className="text-link" onClick={() => notify(t.call_t)}>
                {t.call}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Questions() {
  const { t, clinic, hours, book } = useClinic();
  const questions = [
    [t.q1, t.a1, t.book],
    [t.q2, t.a2, t.nav_rates],
    [t.q3, t.a3, t.cats[1]],
    [t.q4, t.a4, t.nav_bill],
    [t.q5, t.a5, t.nav_bill],
    [t.q6, t.a6, t.nav_visit],
  ];
  return (
    <section id="faq" className="wrap space faq">
      <div>
        <Heading label={t.nav_faq} title={t.fq_h} />
        <div className="contact-card">
          <Photo name="frontdesk" />
          <div>
            <h3>{clinic}</h3>
            <small>{t.place}</small>
            <p>{t.addr}</p>
            <small>
              <Clock3 size={14} />
              {hours}
            </small>
            <Action onClick={() => book()}>{t.book}</Action>
          </div>
        </div>
      </div>
      <div className="questions">
        {questions.map(([q, a, tag], i) => (
          <details key={i} name="faq">
            <summary>
              {q}
              <span className="chip">{tag}</span>
              <span className="arrow">
                <Plus size={20} />
              </span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function PharmacyLicence() {
  const { t, clinic } = useClinic();
  const fields = [
    [t.licence_name, clinic],
    [t.licence_issued, "10/06/2025"],
    [t.licence_expiry, "22/10/2030"],
    [t.licence_authority, "TEST"],
    [t.licence_branch, t.main_branch],
    [t.licence_address, t.addr],
  ];
  return (
    <section
      className="wrap inset"
      id="licence"
      aria-labelledby="licence-title"
    >
      <div className="closing dark">
        <div className="message">
          <Photo name="closing" />
          <div>
            <span className="eyebrow">{t.licence_sample}</span>
            <h2 id="licence-title">{t.licence_title}</h2>
            <p>{t.licence_intro}</p>
          </div>
        </div>
        <div className="licence-card">
          <div className="licence-heading">
            <div>
              <small>{t.licence_number}</small>
              <h3>DEMO00001</h3>
            </div>
            <span className="licence-status">
              <BadgeCheck size={17} />
              {t.licence_status}
            </span>
          </div>
          <dl>
            {fields.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <small>{t.licence_note}</small>
        </div>
      </div>
    </section>
  );
}
export function Footer() {
  const { clinic, t, ix, links, setSheet, book } = useClinic();
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>{t.lead}</p>
          </div>
          <div>
            <small>{t.nav_services}</small>
            {services.map(([titles], item) => (
              <button
                key={item}
                onClick={() => setSheet({ kind: "treatment", item })}
              >
                {titles[ix]}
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
            <small>{t.nav_visit}</small>
            <a href={directions} target="_blank" rel="noopener noreferrer">
              <MapPin />
              {t.addr}
            </a>
            <span>
              <Clock3 />
              {t.wk}
              <br />
              {t.hours_short}
              <br />
              {t.sun} · 10:00 – 1:00
            </span>
            <button onClick={() => book()}>
              <Phone />
              {t.book_wa}
            </button>
          </div>
        </div>
        <div className="fine">
          <span>
            © 2027 {clinic}. {t.em}
          </span>
          <span>
            {t.foot} <a href="https://www.sozoq.in/">SOZOQ</a>.
          </span>
        </div>
      </div>
      <div className="wordmark" aria-hidden="true">
        {clinic.split(" ")[0]}
      </div>
    </footer>
  );
}
