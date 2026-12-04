import PpSection from "../PpSection";
import { rights, policyInfo } from "../data";

export default function S08Rights() {
  return (
    <PpSection id="your-rights" number={8} title="Your Privacy Rights">
      <p className="pp-lead">
        Depending on your habitual residence and legal jurisdiction (including travelers covered
        by the European General Data Protection Regulation (GDPR), UK Data Protection Act 2018,
        or regional US state acts), you enjoy distinct statutory entitlements:
      </p>
      <div className="pp-grid-2 pp-grid-tight">
        {rights.map((right) => (
          <div key={right.title} className="pp-box pp-box-tight">
            <h3 className="pp-h3">{right.title}</h3>
            <p className="pp-small pp-relaxed">{right.text}</p>
          </div>
        ))}
      </div>

      <div className="pp-box pp-box-dark">
        <h3 className="pp-h3">How to Submit a Subject Access Request (SAR):</h3>
        <p className="pp-small pp-indent">
          Dispatch your formal request via email to <strong>{policyInfo.email}</strong> with the
          subject line <em>&ldquo;Subject Access Request - Legal Intake&rdquo;</em>.
        </p>
        <p className="pp-small pp-indent">
          Include your full legal passport name, case reference token (if applicable), and clear
          delineation of the records sought.
        </p>
        <p className="pp-small pp-indent">
          To prevent unauthorized disclosure, our legal compliance desk will verify identity
          before releasing unredacted dossiers. We fulfill validated requests within 30 statutory
          days without assessment fee.
        </p>
      </div>
    </PpSection>
  );
}
