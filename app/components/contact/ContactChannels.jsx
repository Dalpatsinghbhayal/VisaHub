import { ArrowIcon, ChatIcon, ClockIcon, MailIcon, PhoneIcon } from "../common/Icons";
import { channels } from "./data";

const icons = { mail: MailIcon, phone: PhoneIcon, chat: ChatIcon };

// "Choose How You'd Like to Connect" — 3 contact cards
export default function ContactChannels() {
  return (
    <section className="ct-channels" aria-labelledby="ct-channels-title">
      <div className="ct-container">
        <div className="ct-center-head">
          <p className="ct-eyebrow">Get in Touch</p>
          <h2 id="ct-channels-title" className="ct-h2">Choose How You&apos;d Like to Connect.</h2>
          <p className="ct-intro">Reach out through the contact channel that works best for you.</p>
        </div>

        <div className="ct-channel-grid">
          {channels.map((c) => {
            const Icon = icons[c.icon];
            return (
              <article key={c.title} className="ct-card ct-channel">
                <span className="ct-icon-box ct-icon-box-lg">
                  <Icon className="ct-icon-20" />
                </span>
                <p className="ct-label">{c.label}</p>
                <h3 className="ct-channel-title">{c.title}</h3>
                <p className="ct-card-text">{c.text}</p>

                {c.value && <p className="ct-channel-value">{c.value}</p>}
                {c.hours && (
                  <p className="ct-hours">
                    <ClockIcon className="ct-icon-12" />
                    {c.hours}
                  </p>
                )}

                {/* mailto / tel / #anchor — plain links, no JS needed */}
                <a href={c.link.href} className="ct-link">
                  {c.link.label}
                  <ArrowIcon className="ct-icon-12" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
