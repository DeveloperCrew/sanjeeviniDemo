import { Clock3 } from "lucide-react";
import { useClinic } from "../_lib/clinic-context";
import { DoctorFaces, Heading, Photo } from "./shared";

export function About() {
  const { t, clinic } = useClinic();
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
              {t.weekdays} · {t.hoursShort}
              <br />
              {t.sunday} · 10:00 – 1:00
            </p>
          </article>
          <article>
            <span className="chip">
              <i />
              {t.navRates}
            </span>
            <h3>{t.ratesTitle}</h3>
            <p>
              {t.consultationStep} {t.billingStep}
            </p>
          </article>
          <article>
            <span className="chip">
              <DoctorFaces />
              {t.navDoctors}
            </span>
            <h3>{t.speaks}</h3>
            <p>{t.doctors.patwardhan.languages}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
