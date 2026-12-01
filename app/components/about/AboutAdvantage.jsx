const points = [
  {
    number: "01",
    title: "Clear Visa Information",
    text: "Direct consular requirements and evaluation criteria presented without bureaucratic confusion or ambiguous phrasing.",
  },
  {
    number: "02",
    title: "Transparent Guidance",
    text: "Honest processing turnaround timelines, official embassy fee breakdowns, and step-by-step progress transparency.",
  },
  {
    number: "03",
    title: "Organised Documentation",
    text: "Rigorous document checklists tailored precisely to your citizenship, residence permit status, and destination country.",
  },
  {
    number: "04",
    title: "Dedicated Assistance",
    text: "Proactive communication from specialists who track consular appointment updates and changes in visa regulations.",
  },
];

export default function AboutAdvantage() {
  return (
    <section
      className="about-advantage"
      aria-labelledby="about-advantage-title"
    >
      <div className="about-container">
        {/* Section Introduction */}
        <p className="about-eyebrow">The Advantage</p>

        <h2
          id="about-advantage-title"
          className="about-h2 about-advantage-title"
        >
          More Clarity. Better Guidance. Greater Confidence.
        </h2>

        {/* Advantage Cards */}
        <div className="about-adv-grid">
          {points.map((item) => (
            <article key={item.number} className="about-adv-card">
              <p className="about-adv-number">{item.number}</p>

              <h3 className="about-adv-title">{item.title}</h3>

              <p className="about-adv-text">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
