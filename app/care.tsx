import {
  ArrowRight,
  Bandage,
  Check,
  Clock3,
  Droplet,
  FlaskConical,
  Search,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Thermometer,
} from "lucide-react";
import { useClinic } from "./clinic";
import { rates, services, type RateId } from "./content";
import { Arrow, Heading, LanguagePicker, Photo } from "./ui";

export function About() {
  const { t, clinic, doctors } = useClinic();
  return (
    <section id="about" className="wrap space intro">
      <Heading label={clinic + " · " + t.place} title={t.lead}>
        <p>{t.promise}</p>
      </Heading>
      <div className="feature">
        <Photo name="team" />
        <div className="claims">
          <article>
            <span className="chip">
              <Clock3 />
              {t.open}
            </span>
            <h3>{t.timing}</h3>
            <p>
              {t.wk} · {t.hours_short}
              <br />
              {t.sun} · 10:00 – 1:00
            </p>
          </article>
          <article>
            <span className="chip">
              <i />
              {t.nav_rates}
            </span>
            <h3>{t.rates_h}</h3>
            <p>
              {t.s2p} {t.s3p}
            </p>
          </article>
          <article>
            <span className="chip">
              <span className="faces">
                {doctors.map((d) => (
                  <Photo key={d.photo} name={d.photo} />
                ))}
              </span>
              {t.nav_doctors}
            </span>
            <h3>{t.speaks}</h3>
            <p>{t.d3l}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
const media = [
  ["general", 0, Thermometer],
  ["checkup", 2, Droplet],
  ["heart", 2, "cardiology"],
  ["child", 1, "pediatrics"],
  ["care", 1, Syringe],
  ["women", 0, "womens-health"],
  ["blood", null, FlaskConical],
  ["skin", null, Bandage],
] as const;
export function Treatments() {
  const { t, ix, doctors, setSheet, rate } = useClinic();
  return (
    <section id="services" className="wrap space">
      <Heading label={t.nav_services} title={t.sv_h}>
        <p>{t.sv_p}</p>
      </Heading>
      <div className="grid specialties">
        {services.map(([titles, lines, ids], item) => {
          const [image, doc, Icon] = media[item];
          const doctor = doc == null ? null : doctors[doc];
          const first = rate(ids[0]);
          return (
            <article className="specialty" key={item}>
              <div className="media">
                <div className="frame">
                  <Photo name={image} />
                </div>
                {doctor && (
                  <span className="doctor-tag">
                    <Photo name={doctor.photo} />
                    {doctor.name.split(" ")[0]} {doctor.name.split(" ").at(-1)}
                  </span>
                )}
                <span className="icon-tile">
                  {typeof Icon === "string" ? (
                    <img src={"/images/" + Icon + ".svg"} alt="" />
                  ) : (
                    <Icon />
                  )}
                </span>
              </div>
              <div className="card-body">
                <h3>{titles[ix]}</h3>
                <small>{first.category}</small>
                <p>{lines[ix]}</p>
                <div className="chips">
                  <span className="chip">
                    <Clock3 />
                    {first.note}
                  </span>
                  <span className="chip">
                    <Stethoscope />
                    {t.sv_r}
                  </span>
                </div>
                <button
                  className="card-bottom"
                  onClick={() => setSheet({ kind: "treatment", item })}
                  aria-label={titles[ix] + " · " + t.sv_r}
                >
                  <span>
                    {first.title} <strong>{first.price}</strong>
                  </span>
                  <Arrow />
                </button>
              </div>
            </article>
          );
        })}
        <article className="specialty dark">
          <div className="media">
            <div className="frame">
              <Photo name="ecg" />
            </div>
            <span className="icon-tile">
              <img src="/images/medicine.svg" alt="" />
            </span>
          </div>
          <div className="card-body">
            <h3>{t.rates_h}</h3>
            <small>{t.cats.join(" · ")}</small>
            <p>{t.promise}</p>
            <div className="chips">
              <span className="chip">
                <ShieldCheck />
                {t.s3}
              </span>
            </div>
            <a className="card-bottom" href="#rates">
              <strong>{t.see_rates}</strong>
              <Arrow />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
export function LineItems({ ids }: { ids: readonly RateId[] }) {
  const { rate } = useClinic();
  return (
    <ul className="lines">
      {ids.map((id) => (
        <li key={id}>
          <span>{rate(id).title}</span>
          <strong>{rate(id).price}</strong>
        </li>
      ))}
    </ul>
  );
}
export function FirstVisit() {
  const { t, clinic, date, rate, money } = useClinic();
  const bill = ["opd", "cbc", "dress"] as const;
  return (
    <section className="wrap inset" id="bill">
      <div className="panel visit-panel">
        <Heading label={t.nav_bill} title={t.st_h}>
          <p>{t.promise}</p>
        </Heading>
        <div className="visit-grid">
          <div className="visit-photo">
            <Photo name="visit" />
            <span className="doctor-tag">
              <Photo name="frontdesk" />
              {clinic}
            </span>
            <div className="receipt">
              <div>
                <strong>{clinic}</strong>
                <span className="chip">{t.b_no}</span>
              </div>
              <dl>
                <div>
                  <dt>{t.b_pt}</dt>
                  <dd>{t.b_ptn}</dd>
                </div>
                <div>
                  <dt>{t.b_dt}</dt>
                  <dd>{date}</dd>
                </div>
              </dl>
              <LineItems ids={bill} />
              <div className="sum">
                {t.b_tot}
                <strong>
                  {money(bill.reduce((sum, id) => sum + rate(id).value, 0))}
                </strong>
              </div>
              <p>
                <Check size={16} />
                {t.b_paid}
              </p>
            </div>
          </div>
          <ol>
            {[
              [t.s1, t.s1p, t.book],
              [t.s2, t.s2p, t.nav_doctors],
              [t.s3, t.s3p, t.b_paid],
            ].map(([title, body, tag], i) => (
              <li key={title}>
                <span>{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <small>
                    <i />
                    {tag}
                  </small>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
export function Doctors() {
  const { t, doctors, book } = useClinic();
  return (
    <section className="wrap space" id="doctors">
      <Heading label={t.nav_doctors} title={t.docs_h}>
        <a className="team-link" href="#visit">
          <span className="faces">
            {doctors.map((d) => (
              <Photo name={d.photo} key={d.photo} />
            ))}
          </span>
          <span>
            {t.timing}
            <small>{t.nav_visit}</small>
          </span>
          <Arrow />
        </a>
      </Heading>
      <div className="grid doctors">
        {doctors.map((d, i) => (
          <article key={d.photo}>
            <div className="frame">
              <Photo name={d.photo} alt={d.name} />
              <span className="chip">
                {d.degree.split("(")[1].slice(0, -1)}
              </span>
            </div>
            <div>
              <h3>{d.name}</h3>
              <p>{d.degree}</p>
              <dl>
                {[
                  [t.timing, d.timing],
                  [t.treats, d.care],
                  [t.speaks, d.languages],
                  [t.reg, "MMC 0000/00/000" + (i + 1)],
                ].map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <button className="text-link" onClick={() => book(d.id)}>
                {t.book}
                <ArrowRight size={18} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Rates() {
  const { t, search, setSearch, category, chooseCategory, date, book, rate } =
    useClinic();
  const query = search.trim().toLowerCase();
  const results = rates.filter((row) =>
    query
      ? row[3].join(" ").toLowerCase().includes(query)
      : row[1] === category,
  );
  return (
    <section id="rates" className="dark rate-panel">
      <div className="wrap panel">
        <Heading label={t.nav_rates} title={t.rates_h}>
          <p>{t.promise}</p>
        </Heading>
        <div className="grid categories">
          {t.cats.map((label, i) => (
            <button
              key={label}
              onClick={() => chooseCategory(i)}
              aria-pressed={!query && category === i}
            >
              <span className="frame">
                <Photo name={["room-consult", "lab", "room-exam"][i]} />
                <span>{i + 1}</span>
              </span>
              <span>{label}</span>
            </button>
          ))}
        </div>
        <div className="rate-tools">
          <label>
            <Search size={18} />
            <input
              type="search"
              placeholder={t.find}
              aria-label={t.find}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <LanguagePicker anchor="#rates" />
        </div>
        <ul className="prices">
          {results.map(([id]) => {
            const r = rate(id);
            return (
              <li key={id}>
                <span>
                  {r.title}
                  <small>{r.note}</small>
                </span>
                <strong>{r.price}</strong>
                <button className="text-link" onClick={() => book(id)}>
                  {t.b}
                  <ArrowRight size={17} />
                </button>
              </li>
            );
          })}
        </ul>
        {!results.length && (
          <button className="empty" onClick={() => book()}>
            {t.none}
          </button>
        )}
        <div className="updated">
          <ShieldCheck size={18} />
          {t.updated} · {date}
        </div>
      </div>
    </section>
  );
}
