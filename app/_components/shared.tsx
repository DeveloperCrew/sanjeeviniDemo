import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useClinic } from "../_lib/clinic-context";
import { doctorIds, doctorProfiles } from "../_data/clinic";
import type { RateId } from "../_data/rates";

export function Photo({
  name,
  alt = "",
  className = "",
}: {
  name: string;
  alt?: string;
  className?: string;
}) {
  return (
    <img
      className={className}
      src={"/images/" + name + ".webp"}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

export function Arrow() {
  return (
    <span className="arrow">
      <ArrowRight size={20} strokeWidth={1.45} />
    </span>
  );
}

export function Action({
  children,
  onClick,
  href,
  external = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      {children}
      <Arrow />
    </>
  );
  return href ? (
    <a
      className="action"
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {content}
    </a>
  ) : (
    <button type="button" className="action" onClick={onClick}>
      {content}
    </button>
  );
}

export function Brand() {
  const { clinic } = useClinic();
  return (
    <a href="#top" className="brand">
      <img src="/images/mark.svg" width="27" height="27" alt="" />
      <span>{clinic}</span>
    </a>
  );
}

export function Heading({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{label}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function DoctorFaces() {
  return (
    <span className="faces">
      {doctorIds.map((id) => (
        <Photo key={id} name={doctorProfiles[id].photo} />
      ))}
    </span>
  );
}

export function LineItems({ ids }: { ids: readonly RateId[] }) {
  const { rate } = useClinic();
  return (
    <ul className="lines">
      {ids.map((id) => {
        const { title, price } = rate(id);
        return (
          <li key={id}>
            <span>{title}</span>
            <strong>{price}</strong>
          </li>
        );
      })}
    </ul>
  );
}

export function Controls({
  prev,
  next,
  first,
  last,
}: {
  prev: () => void;
  next: () => void;
  first?: boolean;
  last?: boolean;
}) {
  return (
    <div className="controls">
      <button aria-label="Previous" disabled={first} onClick={prev}>
        <ArrowLeft />
      </button>
      <button aria-label="Next" disabled={last} onClick={next}>
        <ArrowRight />
      </button>
    </div>
  );
}
