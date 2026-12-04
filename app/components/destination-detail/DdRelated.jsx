import Link from "next/link";
import Image from "next/image";
import { ArrowIcon } from "../common/Icons";

// "Other Popular Destinations" — 3 cards
export default function DdRelated({ cards }) {
  if (cards.length === 0) return null;

  return (
    <section className="dd-related" aria-labelledby="dd-related-title">
      <div className="dd-container">
        <div className="dd-related-head">
          <div>
            <p className="dd-eyebrow">Explore More Destinations</p>
            <h2 id="dd-related-title" className="dd-h2">Other Popular Schengen &amp; Global Destinations</h2>
          </div>
          <Link href="/destinations" className="dd-link dd-view-all">
            View All Countries
            <ArrowIcon className="dd-icon-12" />
          </Link>
        </div>

        <div className="dd-related-grid">
          {cards.map((card) => (
            <article key={card.slug} className="dd-card dd-rel">
              <div className="dd-rel-photo">
                <Image src={card.image} alt={card.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 363px" className="dd-cover" />
                <span className="dd-rel-tag">{card.name}</span>
              </div>
              <div className="dd-rel-body">
                <p className="dd-rel-meta">{card.meta}</p>
                <h3 className="dd-cat-title">{card.title}</h3>
                <p className="dd-card-text">{card.text}</p>
                <Link href={`/destinations/${card.slug}`} className="dd-link">
                  Explore Destination
                  <span className="dd-sr-only">: {card.name}</span>
                  <ArrowIcon className="dd-icon-12" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
