import { IdCardIcon, SignalIcon } from "../../common/Icons";

const icons = { idCard: IdCardIcon, signal: SignalIcon };

// Two cards side by side (e.g. Visa vs eTA)
export default function CompareCards({ items }) {
  return (
    <div className="bd-compare">
      {items.map((item) => {
        const Icon = icons[item.icon];
        return (
          <div key={item.title} className="bd-card">
            <h3 className="bd-card-title">
              {Icon && <Icon className="bd-icon-16" />}
              {item.title}
            </h3>
            <p className="bd-card-text">{item.text}</p>
            <p className="bd-example">{item.example}</p>
          </div>
        );
      })}
    </div>
  );
}
