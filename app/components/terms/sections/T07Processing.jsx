import TsSection from "../TsSection";
import { ClockIcon } from "../../common/Icons";

export default function T07Processing() {
  return (
    <TsSection id="processing-times" number={7} title="Processing Times & Sovereign Delays">
      <p className="ts-p">
        Any processing turnaround times published on our website (e.g.,{" "}
        <em className="ts-em">&ldquo;5-7 Business Days,&rdquo; &ldquo;Standard 15 Days&rdquo;</em>) reflect
        published historical averages and operational targets estimated by sovereign embassies
        under normal diplomatic conditions.
      </p>
      <div className="ts-box ts-box-icon">
        <ClockIcon className="ts-icon-16" />
        <div>
          <p className="ts-box-label">Force Majeure &amp; Sovereign Discretionary Delays</p>
          <p className="ts-small">
            The Visa Hub assumes no financial liability for consular backlogs caused by embassy
            holiday closures, staffing strikes, political embargoes, heightened security background
            audits, IT system outages at sovereign portals, or seasonal application surges. We
            vigorously recommend purchasing flexible, changeable airline tickets until an official
            visa sticker or digital eVisa is in hand.
          </p>
        </div>
      </div>
    </TsSection>
  );
}
