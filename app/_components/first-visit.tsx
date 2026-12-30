import { Check } from "lucide-react";
import { formatPrice } from "../_data/rates";
import { useClinic } from "../_lib/clinic-context";
import { Heading, LineItems, Photo } from "./shared";

export function FirstVisit() {
  const { t, clinic, date, rate } = useClinic();
  const bill = ["opd", "cbc", "dress"] as const;
  return (
    <section className="wrap inset" id="bill">
      <div className="panel visit-panel">
        <Heading label={t.navBill} title={t.firstVisitTitle}>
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
                <span className="chip">{t.billNumber}</span>
              </div>
              <dl>
                <div>
                  <dt>{t.billPatient}</dt>
                  <dd>{t.billPatientName}</dd>
                </div>
                <div>
                  <dt>{t.billDate}</dt>
                  <dd>{date}</dd>
                </div>
              </dl>
              <LineItems ids={bill} />
              <div className="sum">
                {t.billTotal}
                <strong>
                  {formatPrice(
                    bill.reduce((sum, id) => sum + rate(id).value, 0),
                  )}
                </strong>
              </div>
              <p>
                <Check size={16} />
                {t.billPaid}
              </p>
            </div>
          </div>
          <ol>
            {[
              [t.bookWhatsApp, t.bookingStep, t.book],
              [t.consultationStepTitle, t.consultationStep, t.navDoctors],
              [t.billingStepTitle, t.billingStep, t.billPaid],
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
