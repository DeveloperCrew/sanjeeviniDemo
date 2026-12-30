import { Clock3, ShieldCheck, Stethoscope } from "lucide-react";
import { doctorProfiles } from "../_data/clinic";
import { services } from "../_data/services";
import { useClinic } from "../_lib/clinic-context";
import { Arrow, Heading, Photo } from "./shared";

export function Treatments() {
  const { t, language, setSheet, rate } = useClinic();
  return (
    <section id="services" className="wrap space">
      <Heading label={t.navServices} title={t.servicesTitle}>
        <p>{t.servicesIntro}</p>
      </Heading>
      <div className="grid specialties">
        {services.map(
          ({ title, description, image, rates, doctor, icon: Icon }, item) => {
            const first = rate(rates[0]);
            return (
              <article className="specialty" key={item}>
                <div className="media">
                  <div className="frame">
                    <Photo name={image} />
                  </div>
                  {doctor && (
                    <span className="doctor-tag">
                      <Photo name={doctorProfiles[doctor].photo} />
                      {t.doctors[doctor].name.split(" ")[0]}{" "}
                      {t.doctors[doctor].name.split(" ").at(-1)}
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
                  <h3>{title[language]}</h3>
                  <small>{first.category}</small>
                  <p>{description[language]}</p>
                  <div className="chips">
                    <span className="chip">
                      <Clock3 />
                      {first.note}
                    </span>
                    <span className="chip">
                      <Stethoscope />
                      {t.serviceRates}
                    </span>
                  </div>
                  <button
                    className="card-bottom"
                    onClick={() => setSheet({ kind: "treatment", item })}
                    aria-label={title[language] + " · " + t.serviceRates}
                  >
                    <span>
                      {first.title} <strong>{first.price}</strong>
                    </span>
                    <Arrow />
                  </button>
                </div>
              </article>
            );
          },
        )}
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
            <h3>{t.ratesTitle}</h3>
            <small>{t.categories.join(" · ")}</small>
            <p>{t.promise}</p>
            <div className="chips">
              <span className="chip">
                <ShieldCheck />
                {t.billingStepTitle}
              </span>
            </div>
            <a className="card-bottom" href="#rates">
              <strong>{t.seeRates}</strong>
              <Arrow />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
