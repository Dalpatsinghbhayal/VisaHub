import Image from "next/image";
import {
  CardIcon,
  ChecklistIcon,
  GlobeIcon,
  LockIcon,
  ShieldIcon,
} from "../common/Icons";
import ContactForm from "./ContactForm";
import { advisoryItems } from "./data";

const icons = { card: CardIcon, globe: GlobeIcon, checklist: ChecklistIcon, shield: ShieldIcon };

// Enquiry form (left) + photo and advisory card (right)
export default function ContactFormSection() {
  return (
    <section className="ct-enquiry" id="enquiry" aria-labelledby="ct-form-title">
      <div className="ct-container ct-enquiry-grid">
        {/* ---------- Left: form card ---------- */}
        <div className="ct-card ct-form-card">
          <p className="ct-eyebrow ct-left">Send Us an Enquiry</p>
          <h2 id="ct-form-title" className="ct-h2 ct-form-title">How Can We Help You?</h2>
          <p className="ct-form-intro">
            Share a few details about your requirements and our team can
            understand your enquiry better.
          </p>
          <ContactForm />
        </div>

        {/* ---------- Right: photo + advisory ---------- */}
        <div className="ct-side">
          <div className="ct-photo ct-side-photo">
            <Image
              src="/img/contact/office.jpg"
              alt="The Visa Hub advisory office"
              fill
              sizes="(max-width: 1024px) 100vw, 462px"
              className="ct-cover"
            />
          </div>

          <div className="ct-card ct-advisory">
            <p className="ct-eyebrow ct-left">Verified Advisory</p>
            <h3 className="ct-advisory-title">Comprehensive Advisory Support</h3>
            <ul className="ct-advisory-list">
              {advisoryItems.map((item) => {
                const Icon = icons[item.icon];
                return (
                  <li key={item.title}>
                    <span className="ct-icon-box ct-icon-box-sm">
                      <Icon className="ct-icon-14" />
                    </span>
                    <span>
                      <span className="ct-advisory-item-title">{item.title}</span>
                      <span className="ct-advisory-item-text">{item.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="ct-secure">
              <LockIcon className="ct-icon-16 ct-gold" />
              ISO 27001 Certified &amp; Consular Compliant • 256-bit encrypted data handling
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
