import { CheckIcon } from "../../common/Icons";

// 2x2 grid of requirement cards with a gold check mark
export default function CheckCards({ items }) {
  return (
    <ul className="bd-checks">
      {items.map((item) => (
        <li key={item.title} className="bd-card">
          <h3 className="bd-card-title">
            <span className="bd-gold-check" aria-hidden="true">
              <CheckIcon className="bd-icon-12" />
            </span>
            {item.title}
          </h3>
          <p className="bd-card-text">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
