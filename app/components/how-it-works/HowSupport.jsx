import Image from "next/image";
import {
  EditFileIcon,
  FileTextIcon,
  GlobeSearchIcon,
  HandshakeIcon,
  HeadsetIcon,
} from "../common/Icons";
import { supportItems } from "./data";

const icons = {
  globeSearch: GlobeSearchIcon,
  fileText: FileTextIcon,
  editFile: EditFileIcon,
  headset: HeadsetIcon,
};

export default function HowSupport() {
  return (
    <section className="how-support" aria-labelledby="how-support-title">
      <div className="how-container how-support-grid">
        {/* ---------- Left: text and 4 cards ---------- */}
        <div>
          <p className="how-eyebrow how-eyebrow-left">Our Role in Your Journey</p>
          <h2 id="how-support-title" className="how-h2 how-h2-left">
            Guidance That Makes Every Step Clearer
          </h2>
          <p className="how-support-text">
            Our dedicated visa officers provide systematic procedural clarity,
            strict documentation pre-screening, and personalized support to
            ensure full compliance before embassy submission.
          </p>

          <div className="how-support-cards">
            {supportItems.map((item) => {
              const Icon = icons[item.icon];
              return (
                <article key={item.title} className="how-support-card">
                  <span className="how-support-icon">
                    <Icon className="how-icon-16" />
                  </span>
                  <h3 className="how-support-title">{item.title}</h3>
                  <p className="how-support-card-text">{item.text}</p>
                </article>
              );
            })}
          </div>

          <p className="how-support-notice">
            <strong>Institutional Notice:</strong> The Visa Hub provides expert
            advisory, procedural verification, and administrative preparation
            services. Official visa approvals, operational processing timelines,
            and sovereign entry decisions remain strictly under sovereign
            immigration authority discretion.
          </p>
        </div>

        {/* ---------- Right: photo with floating card ---------- */}
        <div className="how-support-right">
          <div className="how-support-photo">
            <Image
              src="/img/how-it-works/support.jpg"
              alt="Visa specialist reviewing documents with a client"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="how-cover"
            />
          </div>
          <div className="how-support-badge">
            <span className="how-support-badge-icon">
              <HandshakeIcon className="how-icon-18" />
            </span>
            <span>
              <span className="how-support-badge-title">Dedicated Specialist Support</span>
              <span className="how-support-badge-sub">Procedural accuracy &amp; consular compliance assured</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
