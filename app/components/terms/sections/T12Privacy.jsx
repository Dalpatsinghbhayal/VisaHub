import Link from "next/link";
import TsSection from "../TsSection";
import { BadgeCheckIcon } from "../../common/Icons";

export default function T12Privacy() {
  return (
    <TsSection id="privacy" number={12} title="Privacy & Personal Data Handling">
      <p className="ts-p">
        Your privacy and the security of sensitive travel records are paramount. All biometrics,
        identification records, and passport scans collected are processed in strict conformity
        with our comprehensive{" "}
        <Link href="/privacy" className="ts-link ts-link-strong">Privacy Policy</Link>, utilizing
        banking-grade TLS 1.3 encryption and automated document purge cycles post-adjudication.
      </p>
      <p className="ts-aligned">
        <BadgeCheckIcon className="ts-icon-14" />
        Fully aligned with global privacy frameworks and sovereign consular safeguards.
      </p>
    </TsSection>
  );
}
