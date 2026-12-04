import { CheckCircleIcon } from "../common/Icons";
import { checklist } from "./data";

// "Make the Most of Your Consultation" — 5 checklist chips
export default function BookChecklist() {
  return (
    <section className="bk-checklist" aria-labelledby="bk-check-title">
      <div className="bk-container">
        <div className="bk-check-box">
          <div className="bk-check-head">
            <div>
              <p className="bk-eyebrow">Preparation Checklist</p>
              <h2 id="bk-check-title" className="bk-h2">Make the Most of Your Consultation</h2>
            </div>
            <p className="bk-check-text">
              Having these preliminary items accessible helps our advisors address your
              specific context in full depth right from minute one.
            </p>
          </div>
          <ul className="bk-check-list">
            {checklist.map((item) => (
              <li key={item}>
                <CheckCircleIcon className="bk-icon-18" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
