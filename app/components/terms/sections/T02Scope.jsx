import TsSection from "../TsSection";
import { CheckCircleIcon, BankIcon } from "../../common/Icons";
import { services } from "../data";

export default function T02Scope() {
  return (
    <TsSection id="scope" number={2} title="Scope of Services">
      <p className="ts-p">
        The Visa Hub provides high-precision international travel advisory, documentation
        auditing, and consular administrative coordination designed to facilitate outbound
        migration, temporary business transit, and executive mobility. Our scope of provided
        services encompasses:
      </p>
      <ul className="ts-list">
        {services.map((item) => (
          <li key={item.title}>
            <CheckCircleIcon className="ts-icon-14 ts-gold" />
            <p><strong>{item.title}</strong> {item.text}</p>
          </li>
        ))}
      </ul>
      <div className="ts-box">
        <p className="ts-box-title">
          <BankIcon className="ts-icon-16" />
          Explicit Non-Government Legal Classification
        </p>
        <p className="ts-small">
          The Visa Hub is a private, independent international travel documentation and visa
          advisory consultancy.{" "}
          <strong>We are not a sovereign diplomatic mission, embassy, consulate, or government ministry.</strong>{" "}
          We do not hold governmental status, nor do we claim to represent foreign ministries or
          law enforcement branches of any state.
        </p>
      </div>
    </TsSection>
  );
}
