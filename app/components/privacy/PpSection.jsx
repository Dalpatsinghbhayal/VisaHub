// White card used by every policy section: number box + title + content.
// `id` is the anchor the left menu links to (e.g. #cookies).
export default function PpSection({ id, number, title, children }) {
  const num = String(number).padStart(2, "0");
  return (
    <section id={id} className="pp-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="pp-h2">
        <span className="pp-num" aria-hidden="true">{num}</span>
        {number}. {title}
      </h2>
      {children}
    </section>
  );
}
