import TsSection from "../TsSection";
import { warranties } from "../data";

export default function T04Responsibilities() {
  return (
    <TsSection id="responsibilities" number={4} title="User Responsibilities & Warranties">
      <p className="ts-p">
        As a client initiating a visa preparation request, you assume full responsibility for the
        veracity, legal legitimacy, and timeliness of all materials provided to our advisory team.
        Specifically, you warrant and agree that:
      </p>
      <ol className="ts-letters">
        {warranties.map((item, index) => (
          <li key={item.title}>
            <span className="ts-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
            <div>
              <h3 className="ts-h3">{item.title}</h3>
              <p className="ts-small ts-loose">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </TsSection>
  );
}
