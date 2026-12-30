import { useState } from "react";
import { Clock3, MapPin, Phone } from "lucide-react";
import { directions } from "../_data/clinic";
import { useClinic } from "../_lib/clinic-context";
import { Action, Controls, Heading, Photo } from "./shared";

export function Location() {
  const { clinic, t, notify, book } = useClinic();
  const [index, setIndex] = useState(0);
  const photos = [
    ["clinic", t.navInside],
    ["room-consult", t.consultingRoom],
    ["room-exam", t.examRoom],
    ["lab", t.lab],
    ["kids", t.childrensCorner],
    ["checkup", t.pressureCheck],
  ];
  const [photo, caption] = photos[index];
  function move(step: number) {
    setIndex((current) => (current + step + photos.length) % photos.length);
  }
  return (
    <section id="visit" className="wrap space location">
      <Heading label={t.navVisit} title={t.visitTitle}>
        <p>{t.address}</p>
      </Heading>
      <div className="location-grid">
        <div className="gallery" id="inside">
          <Photo key={index} name={photo} alt={caption} />
          <div>
            <span aria-live="polite">{caption}</span>
            <Controls prev={() => move(-1)} next={() => move(1)} />
          </div>
        </div>
        <div className="location-details">
          <a
            className="map"
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>
              {clinic}
              <small>{t.place}</small>
            </span>
            <span>
              <MapPin size={14} />
              {t.directions}
            </span>
          </a>
          <div className="address">
            <h3>{t.address}</h3>
            <p>
              <Clock3 size={18} />
              <span>
                {t.weekdays} · 9:00 – 1:00, 5:00 – 9:00
                <br />
                {t.sunday} · 10:00 – 1:00
              </span>
            </p>
            <p>
              <Phone size={18} />
              {t.emergency}
            </p>
            <div>
              <Action href={directions} external>
                {t.directions}
              </Action>
              <button className="text-link" onClick={() => book()}>
                {t.book}
              </button>
              <button
                className="text-link"
                onClick={() => notify(t.callNotice)}
              >
                {t.call}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
