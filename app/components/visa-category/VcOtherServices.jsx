import Link from "next/link";
import { ArrowIcon, BriefcaseIcon, GraduationIcon, HeadsetIcon, IdCardIcon, LuggageIcon, PlaneConnectIcon } from "../common/Icons";
import { otherServices } from "./data";

const icons = { luggage: LuggageIcon, briefcase: BriefcaseIcon, graduation: GraduationIcon, idCard: IdCardIcon, transit: PlaneConnectIcon, headset: HeadsetIcon };

// "Explore Other Visa Services" — every service except the current one
export default function VcOtherServices({ currentSlug }) {
  const cards = otherServices.filter((s) => s.slug !== currentSlug).slice(0, 5);

  return (
    <section className="vc-other" aria-labelledby="vc-other-title">
      <div className="vc-container">
        <p className="vc-eyebrow">Visa Categories</p>
        <h2 id="vc-other-title" className="vc-h2">Explore Other Visa Services</h2>
        <p className="vc-intro vc-intro-left">
          Discover customized consular clearance tracks tailored to your travel and
          professional objectives.
        </p>

        <div className="vc-other-grid">
          {cards.map((s) => {
            const Icon = icons[s.icon];
            return (
              <article key={s.slug} className="vc-card vc-other-card">
                <span className={`vc-icon-box vc-tone-${s.tone}`}>{Icon && <Icon className="vc-icon-16" />}</span>
                <h3 className="vc-card-title">{s.title}</h3>
                <p className="vc-card-text">{s.text}</p>
                <Link href={s.href} className="vc-small-link">
                  {s.link}
                  <span className="vc-sr-only">: {s.title}</span>
                  <ArrowIcon className="vc-icon-10" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
