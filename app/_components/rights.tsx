import { useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useClinic } from "../_lib/clinic-context";
import { Controls, Heading, Photo } from "./shared";

export function Rights() {
  const { t, clinic } = useClinic();
  const rights = [
    { title: t.rights[0], photo: "care" },
    { title: t.rights[1], photo: "visit" },
    { title: t.rights[2], photo: "checkup" },
    { title: t.rights[3], photo: "team" },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ first: true, last: false });
  function slide(direction: number) {
    const el = ref.current!;
    el.scrollBy({
      left:
        direction *
        ((el.children[1] as HTMLElement).offsetLeft -
          (el.children[0] as HTMLElement).offsetLeft),
      behavior: "smooth",
    });
  }
  return (
    <section id="rights" className="wrap space">
      <Heading label={t.navRights} title={t.rightsTitle}>
        <Controls prev={() => slide(-1)} next={() => slide(1)} {...edge} />
      </Heading>
      <div
        className="stories"
        ref={ref}
        onScroll={(e) => {
          const el = e.currentTarget;
          setEdge({
            first: el.scrollLeft < 2,
            last: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
          });
        }}
      >
        {rights.map(({ title, photo }) => (
          <article key={photo} className="story">
            <Photo
              name={photo}
              className={photo === "team" ? "records-photo" : ""}
            />
            <span className="doctor-tag">
              <ShieldCheck size={17} />
              {t.navRights}
            </span>
            <h3>{title}</h3>
            <div>
              <strong>{clinic}</strong>
              <small>{t.place}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
