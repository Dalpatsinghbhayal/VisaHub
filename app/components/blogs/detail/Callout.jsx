// Light box with a small heading (e.g. "Crucial Distinctions in Business Ingress")
export default function Callout({ title, text }) {
  return (
    <div className="bd-callout">
      <p className="bd-callout-title">{title}</p>
      <p className="bd-callout-text">{text}</p>
    </div>
  );
}
