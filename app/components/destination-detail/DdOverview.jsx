// "Discover France" text + quick facts card
export default function DdOverview({ overview }) {
  return (
    <section className="dd-overview" aria-labelledby="dd-overview-title">
      <div className="dd-container">
        <p className="dd-eyebrow">Destination Overview</p>
        <h2 id="dd-overview-title" className="dd-h2">{overview.title}</h2>
        <p className="dd-overview-text">{overview.text}</p>

        <dl className="dd-facts">
          {overview.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
