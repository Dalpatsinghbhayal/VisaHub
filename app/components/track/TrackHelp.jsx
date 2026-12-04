import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, CalculatorIcon, HeadsetIcon, IdCardIcon, MailIcon } from "../common/Icons";
import { helpSteps } from "./data";

const icons = { calculator: CalculatorIcon, idCard: IdCardIcon, headset: HeadsetIcon };

// "Can't Find Your Application?" — photo + 3 tips
export default function TrackHelp() {
  return (
    <section className="tr-help" id="cant-find" aria-labelledby="tr-help-title">
      <div className="tr-container tr-help-grid">
        <div className="tr-help-photo-wrap">
          <div className="tr-help-photo">
            <Image src="/img/track/help.jpg" alt="Visa specialist handing a passport to a smiling client" fill sizes="(max-width: 1024px) 100vw, 462px" className="tr-cover" />
          </div>
          <div className="tr-desk">
            <p className="tr-desk-title">
              <HeadsetIcon className="tr-icon-16" />
              24/7 Diplomatic Desk
            </p>
            <p className="tr-desk-text">
              Dedicated case specialists on standby across Geneva, London, and
              Washington timezones.
            </p>
          </div>
        </div>

        <div>
          <p className="tr-eyebrow">Assistance Protocol</p>
          <h2 id="tr-help-title" className="tr-h2">Can’t Find Your Application?</h2>
          <p className="tr-intro">
            If your tracking inquiry does not reveal your case or returns unexpected
            verification flags, execute these diagnostic measures:
          </p>

          <ul className="tr-help-list">
            {helpSteps.map((s) => {
              const Icon = icons[s.icon];
              return (
                <li key={s.title}>
                  <p className="tr-help-title">
                    <Icon className="tr-icon-16" />
                    {s.title}
                  </p>
                  <p className="tr-help-text">
                    {s.text}{" "}
                    {s.code && <code className="tr-code">{s.code}</code>}
                    {s.after}
                    {s.phone && (
                      <>
                        <a href="tel:+18008472482">{s.phone}</a> or through encrypted sovereign mail at{" "}
                        <a href={`mailto:${s.mail}`}>{s.mail}</a>.
                      </>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="tr-help-buttons">
            <Link href="/contact" className="tr-btn tr-btn-navy">
              Contact Support Desk
              <MailIcon className="tr-icon-14" />
            </Link>
            <Link href="/how-it-works" className="tr-text-link">
              How It Works Guide
              <ArrowIcon className="tr-icon-12" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
