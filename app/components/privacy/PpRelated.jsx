import Link from "next/link";
import { FileTextIcon, SlidersIcon, ShieldIcon, CalendarIcon } from "../common/Icons";
import { relatedLinks } from "./data";

const icons = { file: FileTextIcon, sliders: SlidersIcon, shield: ShieldIcon, calendar: CalendarIcon };

// Small bar with links to the other legal pages
export default function PpRelated() {
  return (
    <nav className="pp-related" aria-label="Related governance portals">
      <span className="pp-related-label">Related Governance Portals:</span>
      <ul className="pp-related-list">
        {relatedLinks.map((link) => {
          const Icon = icons[link.icon];
          return (
            <li key={link.href}>
              <Link href={link.href} className={link.strong ? "pp-related-link pp-related-strong" : "pp-related-link"}>
                <Icon className="pp-icon-14" />
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
