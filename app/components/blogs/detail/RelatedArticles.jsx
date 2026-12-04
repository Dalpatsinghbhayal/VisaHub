import Link from "next/link";
import Image from "next/image";
import { ArrowIcon } from "../../common/Icons";

// "Keep Exploring" row of 3 cards
export default function RelatedArticles({ cards }) {
  if (cards.length === 0) return null;

  return (
    <section className="bd-related" aria-labelledby="bd-related-title">
      <div className="bd-container">
        <div className="bd-related-head">
          <div>
            <p className="bd-related-eyebrow">Keep Exploring • Related Intelligence</p>
            <h2 id="bd-related-title" className="bd-related-title">Articles Relevant to Your Journey</h2>
          </div>
          <Link href="/blogs" className="bd-related-all">
            View all editorial guides
            <ArrowIcon className="bd-icon-14" />
          </Link>
        </div>

        <div className="bd-related-grid">
          {cards.map((card) => (
            <article key={card.slug} className="bd-rel-card">
              <div className="bd-rel-photo">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 389px"
                  className="bd-cover"
                />
                <span className="bd-rel-tag">{card.category}</span>
              </div>
              <div className="bd-rel-body">
                <p className="bd-rel-meta">
                  {card.readTime}
                  <span className="bd-dot" aria-hidden="true" />
                  {card.date ?? card.tag}
                </p>
                <h3 className="bd-rel-title">{card.title}</h3>
                <p className="bd-rel-text">{card.excerpt}</p>
                <Link href={`/blogs/${card.slug}`} className="bd-rel-link">
                  Read Full Analysis
                  <span className="bd-sr-only">: {card.title}</span>
                  <ArrowIcon className="bd-icon-14" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
