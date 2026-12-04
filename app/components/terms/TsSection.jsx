// White card used by every terms section: number box + title + content.
// `gold` gives the number box the gold "important" style (section 05).
export default function TsSection({ id, number, title, gold = false, children }) {
  return (
    <section id={id} className={gold ? "ts-section ts-section-gold" : "ts-section"} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="ts-h2">
        <span className={gold ? "ts-num ts-num-gold" : "ts-num"} aria-hidden="true">
          {String(number).padStart(2, "0")}
        </span>
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}
