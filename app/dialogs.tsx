import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { localTime, useClinic } from "./clinic";
import { rates, services, type RateId } from "./content";
import { Action } from "./ui";
import { LineItems } from "./care";

function Treatment({ item }: { item: number }) {
  const { t, ix, book } = useClinic();
  const [title, description, ids] = services[item];
  return (
    <>
      <h3 id="sheet-title">{title[ix]}</h3>
      <p>{description[ix]}</p>
      <strong>{t.sv_r}</strong>
      <LineItems ids={ids} />
      <Action onClick={() => book(ids[0])}>{t.book_wa}</Action>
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
            timeZone: "Asia/Kolkata",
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
  const message = t.msg(
    rate(id).title,
    rate(id).price,
    selected.label,
    time(active),
    patient.trim(),
  );
  return (
    <>
      <h3 id="sheet-title">{t.bk_h}</h3>
      <small>{t.demo}</small>
      <label>
        {t.bk_s}
        <select value={id} onChange={(e) => book(e.target.value as RateId)}>
          {rates.map(([key]) => (
            <option value={key} key={key}>
              {rate(key).title}, {rate(key).price}
            </option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend>{t.bk_d}</legend>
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
        <legend>{t.bk_t}</legend>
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
        {t.bk_n}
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
        {t.bk_go}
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
