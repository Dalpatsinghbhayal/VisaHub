import Image from "next/image";

export default function AboutStory() {
  return (
    <section className="about-story">
      <div className="about-container about-story-grid">
        {/* ---------- Left: photo ---------- */}
        <div className="about-story-left">
          <div className="about-story-accent" />
          <div className="about-story-photo">
            {/* Photo: public/img/about/consultation.jpg */}
            <Image
              src="/img/about/consultation.jpg"
              alt="Visa consultant reviewing passport documents with a client"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="about-cover"
            />
          </div>
        </div>

        {/* ---------- Right: text ---------- */}
        <div className="about-story-right">
          <p className="about-eyebrow">Who We Are</p>
          <h2 className="about-h2">Your Trusted Partner in Every Visa Journey.</h2>

          <div className="about-story-text">
            <p>
              The Visa Hub is an international visa assistance platform
              designed to make the visa application journey simpler, clearer,
              and more accessible.
            </p>
            <p>
              We help travellers understand destination-specific visa
              requirements, prepare the necessary documentation, and navigate
              complex consular procedures with greater confidence.
            </p>
            <p>
              From exploring eligible visa pathways to receiving structured
              application guidance, our focus remains firmly on delivering a
              transparent, convenient, and predictable experience at every
              step.
            </p>
          </div>

          <blockquote className="about-quote">
            <p>
              &ldquo;Empowering seamless cross-border mobility with structured
              checklists and transparent consular insights.&rdquo;
            </p>
            <cite>The Visa Hub Global Standards Charter</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
