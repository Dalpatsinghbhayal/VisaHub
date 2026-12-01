import { ShieldIcon } from "../common/Icons";

// Commitment details
const promises = [
  { title: "Data Privacy", text: "Secure handling of applicant information" },
  { title: "Official Sources", text: "Verified consular bulletins" },
  { title: "Applicant First", text: "Empathetic case support" },
];

export default function AboutCommitment() {
  return (
    <section className="about-commit" aria-labelledby="about-commit-title">
      <div className="about-container">
        <div className="about-commit-card">
          {/* Left Section: Commitment Information */}
          <div className="about-commit-left">
            <span className="about-commit-tag">
              <ShieldIcon className="about-icon-14" aria-hidden="true" />
              Our Formal Assurance
            </span>

            <h2 id="about-commit-title" className="about-h2">
              Your Journey Deserves the Right Guidance.
            </h2>

            <p className="about-commit-text">
              We believe that preparing for international travel should feel
              clear, predictable, and manageable. Our commitment is to provide
              verified information, transparent checklists, and dedicated
              application assistance so travellers can approach their visa
              journey with confidence.
            </p>

            {/* Commitment Details */}
            <ul className="about-commit-list">
              {promises.map((item) => (
                <li key={item.title}>
                  <p className="about-commit-item-title">{item.title}</p>

                  <p className="about-commit-item-text">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Section: Assurance Seal */}
          <div className="about-seal" aria-label="Visa guidance assurance">
            <div className="about-seal-icon">
              <ShieldIcon className="about-icon-32" />
            </div>

            <p className="about-seal-title">Dedicated Assistance</p>

            <p className="about-seal-text">
              Transparent Visa Guidance Framework
            </p>

            <span className="about-seal-badge">Applicant Focused</span>
          </div>
        </div>
      </div>
    </section>
  );
}
