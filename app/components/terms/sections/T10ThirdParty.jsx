import TsSection from "../TsSection";

export default function T10ThirdParty() {
  return (
    <TsSection id="third-party" number={10} title="Third-Party Services & Sovereign Portals">
      <p className="ts-p">
        During the course of dossier preparation, our website may display links or interface with
        external sovereign portals (e.g. CEAC, ESTA, ETA, Schengen Visa Portal), flight
        reservation systems, and outsourced handling operators (VFS Global, TLScontact).
      </p>
      <p className="ts-p">
        These external platforms operate under separate privacy policies and terms of use. The
        Visa Hub exercises zero direct administrative control over third-party servers, booking
        APIs, or identity systems and assumes no responsibility for third-party service crashes,
        billing errors, or transmission failures.
      </p>
    </TsSection>
  );
}
