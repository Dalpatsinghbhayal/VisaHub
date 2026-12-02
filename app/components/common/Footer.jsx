import Link from "next/link";
import Image from "next/image";
import { BadgeCheckIcon, ClockIcon, MailIcon, PhoneIcon } from "./Icons";
import { getPrefetchSetting } from "../../lib/routes";

// Footer navigation links
const columns = [
  {
    heading: "Visa Services",
    links: [
      { label: "Tourist Visas", href: "/visa-services/tourist" },
      { label: "Business Visas", href: "/visa-services/business" },
      { label: "Student Visas", href: "/visa-services/student" },
      { label: "Work Visas", href: "/visa-services/work" },
      { label: "Visa Consultation", href: "/visa-services/consultation" },
    ],
  },
  {
    heading: "Top Destinations",
    links: [
      { label: "Schengen Area", href: "/destinations/france" },
      { label: "United Kingdom", href: "/destinations/united-kingdom" },
      { label: "United States", href: "/destinations/united-states" },
      { label: "Japan & Singapore", href: "/destinations/japan" },
      { label: "United Arab Emirates", href: "/destinations/uae" },
    ],
  },
];

// Legal navigation links
const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Security & Compliance", href: "/security" },
  { label: "Cookie Preferences", href: "/cookies" },
];

export default function Footer() {
  return (
    <footer className="ft-footer">
      <div className="ft-container">
        <div className="ft-top">
          {/* Brand Information */}
          <div className="ft-brand">
            <Link href="/" className="ft-logo" aria-label="The Visa Hub Home">
              <Image
                src="/img/logo-white.png"
                alt="The Visa Hub"
                width={128}
                height={49}
              />
            </Link>

            <p className="ft-about">
              A dedicated international visa guidance platform providing
              structured document checklists, form assistance, and consular
              application support.
            </p>

            <p className="ft-tagline">
              <BadgeCheckIcon className="ft-tagline-icon" aria-hidden="true" />
              Global Visa Information &amp; Support
            </p>
          </div>

          {/* Footer Navigation Columns */}
          {columns.map((col) => (
            <nav key={col.heading} className="ft-col" aria-label={col.heading}>
              <h3 className="ft-heading">{col.heading}</h3>

              <ul className="ft-links">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      prefetch={getPrefetchSetting(link.href)}
                      className="ft-link"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Customer Support Information */}
          <div className="ft-col">
            <h3 className="ft-heading">Customer Support</h3>

            <ul className="ft-links">
              <li className="ft-contact">
                <MailIcon className="ft-contact-icon" aria-hidden="true" />

                <a href="mailto:support@thevisahub.com" className="ft-link">
                  support@thevisahub.com
                </a>
              </li>

              <li className="ft-contact">
                <PhoneIcon className="ft-contact-icon" aria-hidden="true" />

                <a href="tel:+18008472482" className="ft-link">
                  +1 (800) 847-2482
                </a>
              </li>

              <li className="ft-contact">
                <ClockIcon className="ft-contact-icon" aria-hidden="true" />

                <span>Mon - Fri: 9:00 AM - 6:00 PM EST</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Copyright and Legal Links */}
        <div className="ft-bottom">
          <p className="ft-copy">
            © 2026 The Visa Hub Inc. All global rights reserved.
          </p>

          <nav aria-label="Legal navigation">
            <ul className="ft-legal">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={getPrefetchSetting(link.href)}
                    className="ft-legal-link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
