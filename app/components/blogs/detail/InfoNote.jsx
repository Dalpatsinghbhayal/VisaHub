import { GavelIcon, InfoIcon } from "../../common/Icons";

const icons = { info: InfoIcon, gavel: GavelIcon };

/* Highlighted note.
   variant "fill"   -> light blue box (Key Consular Takeaway)
   variant "border" -> navy left border (Official Sovereign Clarification) */
export default function InfoNote({ icon, title, text, variant = "fill" }) {
  const Icon = icons[icon];
  return (
    <aside className={`bd-note bd-note-${variant}`}>
      {Icon && <Icon className="bd-icon-18 bd-note-icon" />}
      <div>
        <p className="bd-note-title">{title}</p>
        <p className="bd-note-text">{text}</p>
      </div>
    </aside>
  );
}
