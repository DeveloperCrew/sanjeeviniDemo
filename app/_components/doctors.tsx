import { ArrowRight } from "lucide-react";
import { doctorIds, doctorProfiles } from "../_data/clinic";
import { useClinic } from "../_lib/clinic-context";
import { Arrow, DoctorFaces, Heading, Photo } from "./shared";

export function Doctors() {
  const { t, book } = useClinic();
  return (
    <section className="wrap space" id="doctors">
      <Heading label={t.navDoctors} title={t.doctorsTitle}>
        <a className="team-link" href="#visit">
          <DoctorFaces />
          <span>
            {t.timing}
            <small>{t.navVisit}</small>
          </span>
          <Arrow />
        </a>
      </Heading>
      <div className="grid doctors">
        {doctorIds.map((id, i) => {
          const doctor = t.doctors[id];
          const { photo, rateId } = doctorProfiles[id];
          return (
            <article key={photo}>
              <div className="frame">
                <Photo name={photo} alt={doctor.name} />
                <span className="chip">
                  {doctor.degree.match(/\(([^)]+)\)/)?.[1] ?? doctor.degree}
                </span>
              </div>
              <div>
                <h3>{doctor.name}</h3>
                <p>{doctor.degree}</p>
                <dl>
                  {[
                    [t.timing, doctor.timing],
                    [t.treats, doctor.care],
                    [t.speaks, doctor.languages],
                    [t.registration, "MMC 0000/00/000" + (i + 1)],
                  ].map(([key, value]) => (
                    <div key={key}>
                      <dt>{key}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <button className="text-link" onClick={() => book(rateId)}>
                  {t.book}
                  <ArrowRight size={18} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
