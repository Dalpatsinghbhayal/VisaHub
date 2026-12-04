import Link from "next/link";
import { ArrowIcon } from "../common/Icons";
import { practiceLinks } from "./data";

// "More About Our Cookie Practices" + "Need More Information?"
export default function CkMore() {
  return (
    <section className="ck-more-section" aria-labelledby="ck-more-title">
      <div className="ck-container">
        <div className="ck-more">
          <div>
            <h2 id="ck-more-title" className="ck-box-title">More About Our Cookie Practices</h2>
            <p className="ck-more-text">
              For more information about how personal information is handled, please review our Privacy Policy.
            </p>
            <p className="ck-more-small">
              Your cookie preferences may be updated at any time through the Cookie Preferences
              link available on the website.
            </p>
          </div>
          <ul className="ck-more-links">
            {practiceLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="ck-chip-link">
                  {link.label}
                  <ArrowIcon className="ck-icon-12" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="ck-need">
          <div>
            <h2 className="ck-box-title">Need More Information?</h2>
            <p className="ck-more-text">
              If you have questions about cookies, privacy or how your information is handled,
              please contact our team.
            </p>
          </div>
          <Link href="/contact" className="ck-btn ck-btn-navy">
            Contact Us
            <ArrowIcon className="ck-icon-14" />
          </Link>
        </div>
      </div>
    </section>
  );
}
