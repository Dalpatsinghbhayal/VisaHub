import Image from "next/image";
import { BoltIcon, ClockIcon, FileTextIcon, LockIcon, ShieldIcon, UsersIcon } from "../common/Icons";
import { features, trustBadges } from "./data";

const icons = {
  file: FileTextIcon,
  users: UsersIcon,
  bolt: BoltIcon,
  shield: ShieldIcon,
  lock: LockIcon,
  clock: ClockIcon,
};

/* Left dark panel with photo, heading and feature cards.
   title / highlight / text / items are props, so Register, Forgot, Reset can reuse it. */
export default function AuthShowcase({ title, highlight, text, items = features }) {
  return (
    <div className="auth-showcase">
      {/* Background photo (dark overlay is added in CSS) */}
      <Image
        src="/img/auth/lounge.jpg"
        alt=""
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 480px"
        className="auth-showcase-bg"
      />

      <div className="auth-showcase-inner">
        <div className="auth-logo-box">
          <Image src="/img/logo.png" alt="The Visa Hub" width={120} height={40} className="auth-logo" />
        </div>

        <span className="auth-pill">
          <span className="auth-pill-dot" aria-hidden="true" />
          Gateway to 70+ Jurisdictions
        </span>

        <h1 className="auth-showcase-title">
          {title}
          <br />
          <span className="auth-gold-text">{highlight}</span>
        </h1>
        <p className="auth-showcase-text">{text}</p>

        <ul className="auth-features">
          {items.map((f) => {
            const Icon = icons[f.icon] ?? ShieldIcon;
            return (
              <li key={f.title} className="auth-feature">
                <span className={`auth-feature-icon auth-feature-${f.color}`}>
                  <Icon className="auth-icon-18" />
                </span>
                <span>
                  <span className="auth-feature-title">{f.title}</span>
                  <span className="auth-feature-text">{f.text}</span>
                </span>
              </li>
            );
          })}
        </ul>

        <p className="auth-badges">
          {trustBadges.map((b, i) => (
            <span key={b}>
              {i > 0 && <span className="auth-badge-dot" aria-hidden="true">•</span>}
              {b}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
