import { useClinic } from "../_lib/clinic-context";

export function Hero() {
  const { t, book } = useClinic();
  const split = t.headline.indexOf(". ") + 1;
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          {t.headline.slice(0, split)}
          <br />
          {t.headline.slice(split).trim()}
        </h1>
        <p>{t.lead}</p>
        <div className="hero-actions">
          <button onClick={() => book()}>{t.bookWhatsApp}</button>
          <a href="#rates">{t.seeRates}</a>
        </div>
      </div>
      <div className="portrait">
        <img src="/images/hero.png" fetchPriority="high" alt="" />
      </div>
    </section>
  );
}
