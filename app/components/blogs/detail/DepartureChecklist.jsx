import { CheckIcon } from "../../common/Icons";

// Final checklist: bold lead text + normal text (no HTML strings needed)
export default function DepartureChecklist({ items }) {
  return (
    <ul className="bd-checklist">
      {items.map((item) => (
        <li key={item.lead}>
          <CheckIcon className="bd-icon-14 bd-checklist-icon" />
          <p>
            <strong>{item.lead}</strong> {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}
