import { Clock3, Plus } from "lucide-react";
import { useClinic } from "../_lib/clinic-context";
import { Action, Heading, Photo } from "./shared";

export function Questions() {
  const { t, clinic, hours, book } = useClinic();
  return (
    <section id="faq" className="wrap space faq">
      <div>
        <Heading label={t.navFaq} title={t.faqTitle} />
        <div className="contact-card">
          <Photo name="frontdesk" />
          <div>
            <h3>{clinic}</h3>
            <small>{t.place}</small>
            <p>{t.address}</p>
            <small>
              <Clock3 size={14} />
              {hours}
            </small>
            <Action onClick={() => book()}>{t.book}</Action>
          </div>
        </div>
      </div>
      <div className="questions">
        {t.questions.map(({ question, answer, tag }) => (
          <details key={question} name="faq">
            <summary>
              {question}
              <span className="chip">{tag}</span>
              <span className="arrow">
                <Plus size={20} />
              </span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
