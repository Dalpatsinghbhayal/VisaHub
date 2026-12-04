import Image from "next/image";

// Photo card under the summary (Server Component, passed in as a prop)
export default function ApplyPromo() {
  return (
    <div className="ap-promo">
      <div className="ap-promo-photo">
        <Image src="/img/auth/lounge.jpg" alt="Airport lounge at sunset" fill sizes="336px" className="ap-cover" />
        <p className="ap-promo-caption">
          <span className="ap-promo-label">Diplomatic Escort Ready</span>
          Fast-Track VFS &amp; Biometric Booking
        </p>
      </div>
      <p className="ap-promo-text">
        Our case managers monitor consulate reservation servers every 90 seconds
        to lock in priority appointment cancellations.
      </p>
    </div>
  );
}
