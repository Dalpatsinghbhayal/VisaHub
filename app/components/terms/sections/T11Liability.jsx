import TsSection from "../TsSection";

export default function T11Liability() {
  return (
    <TsSection id="liability" number={11} title="Limitation of Liability">
      <p className="ts-subhead ts-caps">Maximum Statutory Cap on Liability</p>
      <p className="ts-p">
        To the maximum extent permissible under applicable law, in no event shall The Visa Hub,
        its directors, officers, consular specialists, or contractors be liable for any indirect,
        punitive, incidental, special, consequential, or exemplary damages—including but not
        limited to loss of profits, cancelled travel itineraries, non-refundable flight tickets,
        conference registrations, or corporate contract forfeitures—arising from the use or
        inability to use this platform.
      </p>
      <p className="ts-p">
        Under all circumstances, the cumulative financial liability of The Visa Hub for any and
        all claims related to our services shall be strictly capped at the total amount actually
        paid by you to The Visa Hub for its advisory services in connection with the disputed
        application.
      </p>
    </TsSection>
  );
}
