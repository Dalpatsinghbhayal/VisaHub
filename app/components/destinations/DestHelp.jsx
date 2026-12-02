import Link from "next/link";
import Image from "next/image";
import { getPrefetchSetting } from "../../lib/routes";
import {
  ArrowIcon,
  CheckCircleIcon,
  HeadsetIcon,
  MessageIcon,
} from "../common/Icons";

const points = [
  "Passport Eligibility Analysis",
  "Consular Appointment Booking",
  "Document Dossier Review",
  "1-on-1 Specialist Support",
];

export default function DestHelp() {
  return (
    <section className="dest-help" aria-labelledby="dest-help-title">
      <div className="dest-container-wide">
        <div className="dest-help-card">
          <div className="dest-help-left">
            <p className="dest-eyebrow dest-with-icon">
              <HeadsetIcon className="dest-icon-14" aria-hidden="true" />
              Consular Advisory Desk
            </p>

            <h2 className="dest-h2" id="dest-help-title">
              Not Sure Which Visa You Need?
            </h2>

            <p className="dest-help-text">
              Our team can help you understand your travel requirements and find
              the right visa guidance for your destination.
            </p>

            <ul className="dest-help-list">
              {points.map((point) => (
                <li key={point}>
                  <CheckCircleIcon
                    className="dest-icon-14"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>

            <div className="dest-help-buttons">
              <Link
                href="/contact"
                prefetch={getPrefetchSetting("/contact")}
                className="dest-btn-yellow"
              >
                Speak to a Specialist
                <MessageIcon className="dest-icon-16" aria-hidden="true" />
              </Link>

              <Link href="/visa-services" className="dest-btn-outline-blue">
                Explore Visa Services
                <ArrowIcon className="dest-icon-12" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="dest-help-photo">
            <Image
              src="/img/explore/help.jpg"
              alt="Visa specialist advising a client"
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="dest-cover"
            />
            <div className="dest-help-fade" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
