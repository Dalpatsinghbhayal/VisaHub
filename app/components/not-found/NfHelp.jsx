import Link from "next/link";
import { HeadsetIcon, MessageIcon, ChecklistIcon } from "../common/Icons";

// Navy help band at the bottom
export default function NfHelp() {
  return (
    <section className="nf-help-section" aria-labelledby="nf-help-title">
      <div className="nf-container">
        <div className="nf-help">
          <div>
            <p className="nf-help-eyebrow">
              <HeadsetIcon className="nf-icon-16" />
              Priority Diplomatic Concierge
            </p>
            <h2 id="nf-help-title" className="nf-help-title">Need a Little Help With Your Travel Documents?</h2>
            <p className="nf-help-text">
              If you were looking for urgent travel rules, complex dual-citizenship entry
              dossiers, or have questions regarding an ongoing passport review, our consular
              desk is reachable 24/7.
            </p>
          </div>

          <div className="nf-help-buttons">
            <Link href="/book-consultation" className="nf-btn nf-btn-white">
              <MessageIcon className="nf-icon-16" />
              Contact a Specialist
            </Link>
            <Link href="/track" className="nf-btn nf-btn-glass">
              <ChecklistIcon className="nf-icon-16" />
              Track Application
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
