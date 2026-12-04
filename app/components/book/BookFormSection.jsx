import Image from "next/image";
import { ClockIcon, ListCheckIcon, MapPinIcon, ShapesIcon, ShieldIcon } from "../common/Icons";
import BookForm from "./BookForm";
import { helpTopics } from "./data";

const icons = { shapes: ShapesIcon, pin: MapPinIcon, list: ListCheckIcon, clock: ClockIcon };

// Form card (left) + "What We'll Help You Understand" panel (right)
export default function BookFormSection() {
  return (
    <section className="bk-form-section" id="book-form" aria-labelledby="bk-form-title">
      <div className="bk-container bk-form-grid">
        <div className="bk-form-card">
          <p className="bk-eyebrow">Request a Consultation</p>
          <h2 id="bk-form-title" className="bk-h2">Let’s Understand Your Visa Requirements</h2>
          <p className="bk-form-intro">
            Share a few details so our team can prepare specific dossier parameters
            prior to your session.
          </p>
          <BookForm />
        </div>

        <aside className="bk-side" aria-label="What the consultation covers">
          <div className="bk-side-photo">
            <Image src="/img/contact/office.jpg" alt="Consular advisor reviewing documents" fill sizes="(max-width: 1024px) 100vw, 397px" className="bk-cover" />
            <p className="bk-side-caption">
              <span>Expert Consular Review</span>
              <span className="bk-side-caption-right">Strict Privacy Standards</span>
            </p>
          </div>

          <h3 className="bk-side-title">What We’ll Help You Understand</h3>
          <p className="bk-side-text">
            Our advisory removes procedural guesswork before you lodge applications with consulates.
          </p>

          <ul className="bk-side-list">
            {helpTopics.map((t) => {
              const Icon = icons[t.icon];
              return (
                <li key={t.title}>
                  <span className="bk-side-icon"><Icon className="bk-icon-16" /></span>
                  <span>
                    <span className="bk-side-item-title">{t.title}</span>
                    <span className="bk-side-item-text">{t.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="bk-iso">
            <ShieldIcon className="bk-icon-22" />
            <span>
              <span className="bk-iso-title">ISO/IEC 27001 Certified Escrow</span>
              All client passport data protected under military-grade consular encryption.
            </span>
          </p>
        </aside>
      </div>
    </section>
  );
}
