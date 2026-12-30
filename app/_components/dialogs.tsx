import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { rateIds, type RateId } from "../_data/rates";
import { services } from "../_data/services";
import { clinicTimeZone, localTime } from "../_lib/clinic-time";
import { useClinic } from "../_lib/clinic-context";
import { Action, LineItems } from "./shared";

function Treatment({ item }: { item: number }) {
  const { t, language, book } = useClinic();
  const { title, description, rates: ids } = services[item];
  return (
    <>
      <h3 id="sheet-title">{title[language]}</h3>
      <p>{description[language]}</p>
      <strong>{t.serviceRates}</strong>
      <LineItems ids={ids} />
      <Action onClick={() => book(ids[0])}>{t.bookWhatsApp}</Action>
    </>
  );
}
const slots = [10, 11.5, 18, 19.5];

function Booking({ id }: { id: RateId }) {
  const { t, book, rate, locale, now, patient, setPatient } = useClinic();
  const [day, chooseDay] = useState(0),
    [slot, chooseSlot] = useState(11.5);
  const days = [0, 1, 2]
    .map((offset) => {
      const date = new Date(now.getTime() + 86400000 * offset);
      const { sunday, time } = localTime(date);
      return {
        offset,
        label:
          [t.today, t.tomorrow][offset] ||
          date.toLocaleDateString(locale, {
            weekday: "long",
            timeZone: clinicTimeZone,
          }),
        times: slots.filter(
          (h) => (!sunday || h < 13) && (offset > 0 || h > time),
        ),
      };
    })
    .filter((d) => d.times.length);
  const selected = days.find((d) => d.offset === day) ?? days[0];
  const active = selected.times.includes(slot) ? slot : selected.times[0];
  const time = (h: number) =>
    Math.floor(h % 12) + (h % 1 ? ":30" : ":00") + (h >= 12 ? " pm" : " am");
  const service = rate(id);
  const message = t.bookingMessage(
    service.title,
    service.price,
    selected.label,
    time(active),
    patient.trim(),
  );
  return (
    <>
      <h3 id="sheet-title">{t.bookingTitle}</h3>
      <small>{t.bookingNotice}</small>
      <label>
        {t.bookingService}
        <select value={id} onChange={(e) => book(e.target.value as RateId)}>
          {rateIds.map((key) => {
            const { title, price } = rate(key);
            return (
              <option value={key} key={key}>
                {title}, {price}
              </option>
            );
          })}
        </select>
      </label>
      <fieldset>
        <legend>{t.bookingDay}</legend>
        {days.map((d) => (
          <button
            key={d.offset}
            aria-pressed={selected.offset === d.offset}
            onClick={() => chooseDay(d.offset)}
          >
            {d.label}
          </button>
        ))}
      </fieldset>
      <fieldset>
        <legend>{t.bookingTime}</legend>
        {selected.times.map((h) => (
          <button
            key={h}
            aria-pressed={active === h}
            onClick={() => chooseSlot(h)}
          >
            {time(h)}
          </button>
        ))}
      </fieldset>
      <label>
        {t.patientName}
        <input
          value={patient}
          onChange={(e) => setPatient(e.target.value)}
          autoComplete="name"
          maxLength={100}
        />
      </label>
      <div className="preview">{message}</div>
      <Action
        href={"https://wa.me/?text=" + encodeURIComponent(message)}
        external
      >
        {t.sendWhatsApp}
      </Action>
    </>
  );
}

export function Dialogs() {
  const { sheet, close, notice } = useClinic();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    if (sheet) {
      if (!dialog.open) dialog.showModal();
    } else dialog.close();
  }, [sheet]);
  return (
    <>
      <dialog
        ref={ref}
        aria-labelledby="sheet-title"
        onCancel={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="sheet">
          <button className="close" onClick={close} aria-label="Close">
            <X size={20} />
          </button>
          {sheet?.kind === "treatment" && <Treatment item={sheet.item} />}
          {sheet?.kind === "booking" && <Booking id={sheet.id} />}
        </div>
      </dialog>
      <div role="status" className="toast">
        {notice}
      </div>
    </>
  );
}
