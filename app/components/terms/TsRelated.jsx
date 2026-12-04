import Link from "next/link";
import { LockIcon, SlidersIcon, ShieldIcon, CalendarIcon } from "../common/Icons";
import { relatedLinks } from "./data";

const icons = { lock: LockIcon, sliders: SlidersIcon, shield: ShieldIcon, calendar: CalendarIcon };

// Full-width white strip with links to the other legal pages
export default function TsRelated() {
  return (
    <nav className="ts-related" aria-label="Related legal and regulatory frameworks">
      <div className="ts-container ts-related-inner">
        <span className="ts-related-label">Related Legal &amp; Regulatory Frameworks</span>
        <ul className="ts-related-list">
          {relatedLinks.map((link) => {
            const Icon = icons[link.icon];
            const cls = link.gold ? "ts-related-link ts-related-gold" : link.navy ? "ts-related-link ts-related-navy" : "ts-related-link";
            return (
              <li key={link.href}>
                <Link href={link.href} className={cls}>
                  <Icon className="ts-icon-14" />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
