import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, ClockIcon, ShieldIcon, StarIcon } from "../common/Icons";
import { featured } from "./data";

export default function BlogHero() {
  return (
    <section className="blog-hero" aria-labelledby="blog-hero-title">
      <div className="blog-container">
        {/* ---------- Page heading ---------- */}
        <div className="blog-head">
          <div>
            <p className="blog-eyebrow">
              <span className="blog-dot" aria-hidden="true" />
              The Visa Hub Journal • Travel &amp; Consular Intelligence
            </p>
            <h1 id="blog-hero-title" className="blog-title">
              <span className="blog-title-blue">Travel Smarter.</span>
              <br />
              Explore Further.
            </h1>
            <p className="blog-lead">
              Discover helpful visa information, destination guides and travel
              insights to prepare for your next international journey.
            </p>
          </div>

          <div className="blog-issue">
            <span className="blog-issue-chip">
              <ShieldIcon className="blog-icon-12" />
              Issue 2025 • Global Mobility &amp; Transit
            </span>
            <p className="blog-issue-text">
              Visa guidance, travel inspiration and useful information in one place.
            </p>
          </div>
        </div>

        {/* ---------- Featured article ---------- */}
        <article className="blog-feature">
          <div className="blog-feature-photo">
            {/* priority: biggest image above the fold */}
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 672px"
              className="blog-cover"
            />
            <span className="blog-feature-tag">{featured.category}</span>
          </div>

          <div className="blog-feature-body">
            <div className="blog-feature-top">
              <span className="blog-pick">
                <StarIcon className="blog-icon-12" />
                Editor&apos;s Pick • Featured Dossier
              </span>
              <time className="blog-feature-date">{featured.date}</time>
            </div>

            <h2 className="blog-feature-title">{featured.title}</h2>
            <p className="blog-feature-text">{featured.excerpt}</p>

            <dl className="blog-stats">
              {featured.stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="blog-feature-foot">
              <span className="blog-meta-item">
                <ClockIcon className="blog-icon-16" />
                {featured.readTime}
              </span>
              <span className="blog-meta-dot" aria-hidden="true" />
              <span className="blog-meta-item">{featured.author}</span>

              <Link href={`/blogs/${featured.slug}`} className="blog-read-btn">
                Read Full Article
                <ArrowIcon className="blog-icon-14" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
