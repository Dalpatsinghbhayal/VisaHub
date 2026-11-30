import { CheckCircleIcon, CompassIcon, EyeIcon, SparkleIcon } from "../common/Icons";

export default function AboutMission() {
  return (
    <section className="about-mission">
      <div className="about-container">
        <div className="about-center-head">
          <p className="about-eyebrow">What Drives Us</p>
          <h2 className="about-h2">Built Around Your Travel Aspirations.</h2>
        </div>

        <div className="about-mission-grid">
          {/* ---------- Mission ---------- */}
          <article className="about-mv-card about-mv-light">
            <div>
              <div className="about-mv-top">
                <div className="about-mv-icon about-mv-icon-white">
                  <CompassIcon className="about-icon-22" />
                </div>
                <span className="about-mv-label about-label-gold">Core Purpose</span>
              </div>
              <h3 className="about-mv-title">Our Mission</h3>
              <p className="about-mv-text">
                To simplify visa assistance by making essential requirements,
                transparent application workflows, and proactive consular
                support immediately accessible to travellers worldwide.
              </p>
            </div>
            <p className="about-mv-footer">Direct Clarity ›</p>
          </article>

          {/* ---------- Vision ---------- */}
          <article className="about-mv-card about-mv-white">
            <div className="about-mv-topline" />
            <div>
              <div className="about-mv-top">
                <div className="about-mv-icon about-mv-icon-blue">
                  <EyeIcon className="about-icon-22" />
                </div>
                <span className="about-mv-label about-label-blue">Global Outlook</span>
              </div>
              <h3 className="about-mv-title">Our Vision</h3>
              <p className="about-mv-text">
                To make international travel preparation a transparent,
                dependable, and confident experience for professionals,
                families, and solo explorers regardless of border complexity.
              </p>
            </div>
            <p className="about-mv-footer">Unrestricted Mobility ›</p>
          </article>

          {/* ---------- Values ---------- */}
          <article className="about-mv-card about-mv-dark">
            <div>
              <div className="about-mv-top">
                <div className="about-mv-icon about-mv-icon-dark">
                  <SparkleIcon className="about-icon-22" />
                </div>
                <span className="about-mv-label about-label-dark">Guiding Principles</span>
              </div>
              <h3 className="about-mv-title">Our Values</h3>
              <p className="about-mv-text">
                Transparency, reliability, and rigorous attention to consular
                accuracy guide every single file we process and every journey
                we champion.
              </p>
              <ul className="about-mv-chips">
                <li>Transparency</li>
                <li>Reliability</li>
                <li>Customer Focus</li>
              </ul>
            </div>
            <p className="about-mv-footer">
              High Quality Standards
              <CheckCircleIcon className="about-icon-14" />
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
