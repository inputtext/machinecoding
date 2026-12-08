import { ArrowUpRight } from "lucide-react";

export default function FeatureTile({ title, description, icon: Icon, color, href }) {
  return (
    <a className={"feature-tile " + color} href={href}>
      <span className="tile-icon" aria-hidden="true">
        <Icon size={21} strokeWidth={2.3} />
      </span>

      <span className="tile-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </span>

      <ArrowUpRight className="tile-arrow" size={17} aria-hidden="true" />
    </a>
  );
}