import { useState } from "react";
import { ArrowRight, Search, ShieldCheck } from "lucide-react";
import { rateIds, rates } from "../_data/rates";
import { useClinic } from "../_lib/clinic-context";
import { LanguagePicker } from "./language-picker";
import { Heading, Photo } from "./shared";

export function Rates() {
  const { t, date, book, rate } = useClinic();
  const [category, setCategory] = useState(0);
  const [search, setSearch] = useState("");
  function chooseCategory(index: number) {
    setSearch("");
    setCategory(index);
  }
  const query = search.trim().toLowerCase();
  const results = rateIds.filter((id) =>
    query
      ? Object.values(rates[id].title).some((title) =>
          title.toLowerCase().includes(query),
        )
      : rates[id].category === category,
  );
  return (
    <section id="rates" className="dark rate-panel">
      <div className="wrap panel">
        <Heading label={t.navRates} title={t.ratesTitle}>
          <p>{t.promise}</p>
        </Heading>
        <div className="grid categories">
          {t.categories.map((label, i) => (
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
              placeholder={t.searchRates}
              aria-label={t.searchRates}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <LanguagePicker anchor="#rates" />
        </div>
        <ul className="prices">
          {results.map((id) => {
            const { title, note, price } = rate(id);
            return (
              <li key={id}>
                <span>
                  {title}
                  <small>{note}</small>
                </span>
                <strong>{price}</strong>
                <button className="text-link" onClick={() => book(id)}>
                  {t.bookShort}
                  <ArrowRight size={17} />
                </button>
              </li>
            );
          })}
        </ul>
        {!results.length && (
          <button className="empty" onClick={() => book()}>
            {t.noResults}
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
