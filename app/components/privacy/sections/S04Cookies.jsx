import PpSection from "../PpSection";
import { cookieTypes } from "../data";

export default function S04Cookies() {
  return (
    <PpSection id="cookies" number={4} title="Cookies and Website Analytics">
      <p className="pp-lead">
        The Visa Hub utilizes minimal, high-efficiency cookie tokens and localized web storage
        entities. Our deployment falls into two strict functional classes:
      </p>
      {cookieTypes.map((item) => (
        <div key={item.title} className="pp-box">
          <div className="pp-box-head">
            <h3 className="pp-h3">{item.title}</h3>
            <span className={item.dark ? "pp-badge pp-badge-dark" : "pp-badge"}>{item.badge}</span>
          </div>
          <p className="pp-small">{item.text}</p>
        </div>
      ))}
      <p className="pp-small pp-after">
        Visitors maintain complete discretion over cookie permissions. You may instruct your web
        browser to reject cookies, configure domain-specific exceptions, or purge active tokens
        via your browser settings at any point.
      </p>
    </PpSection>
  );
}
