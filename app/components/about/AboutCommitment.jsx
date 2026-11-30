import { ShieldIcon } from "../common/Icons";

const promises = [
  { title: "Data Privacy", text: "256-bit encrypted vaults" },
  { title: "Official Sources", text: "Verified consular bulletins" },
  { title: "Applicant First", text: "Empathetic case support" },
];

export default function AboutCommitment() {
  return (
    <section className="about-commit">
      <div className="about-container">
        <div className="about-commit-card">
          {/* ---------- Left: text ---------- */}
          <div className="about-commit-left">
            <span className="about-commit-tag">
              <ShieldIcon className="about-icon-14" />
              Our Formal Assurance
            </span>
            <h2 className="about-h2">Your Journey Deserves the Right Guidance.</h2>
            <p className="about-commit-text">
              We believe that preparing for international travel should feel
              clear, predictable, and manageable. Our commitment is to provide
              verified information, transparent checklists, and dedicated
              application assistance so travellers can approach their visa
              journey with absolute confidence.
            </p>

            <ul className="about-commit-list">
              {promises.map((item) => (
                <li key={item.title}>
                  <p className="about-commit-item-title">{item.title}</p>
                  <p className="about-commit-item-text">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Right: seal ---------- */}
          <div className="about-seal">
            <div className="about-seal-icon">
              <ShieldIcon className="about-icon-32" />
            </div>
            <p className="about-seal-title">Certified Assistance</p>
            <p className="about-seal-text">Compliant Consular Guidance Framework</p>
            <span className="about-seal-badge">Verified Standard</span>
          </div>
        </div>
      </div>
    </section>
  );
}
