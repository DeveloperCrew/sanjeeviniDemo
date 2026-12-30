import { BadgeCheck } from "lucide-react";
import { useClinic } from "../_lib/clinic-context";
import { Photo } from "./shared";

export function PharmacyLicence() {
  const { t, clinic } = useClinic();
  const fields = [
    [t.licenceName, clinic],
    [t.licenceIssued, "10/06/2025"],
    [t.licenceExpiry, "22/10/2030"],
    [t.licenceAuthority, "TEST"],
    [t.licenceBranch, t.mainBranch],
    [t.licenceAddress, t.address],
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
            <span className="eyebrow">{t.licenceSample}</span>
            <h2 id="licence-title">{t.licenceTitle}</h2>
            <p>{t.licenceIntro}</p>
          </div>
        </div>
        <div className="licence-card">
          <div className="licence-heading">
            <div>
              <small>{t.licenceNumber}</small>
              <h3>DEMO00001</h3>
            </div>
            <span className="licence-status">
              <BadgeCheck size={17} />
              {t.licenceStatus}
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
          <small>{t.licenceNote}</small>
        </div>
      </div>
    </section>
  );
}
