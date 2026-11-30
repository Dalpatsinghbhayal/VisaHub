import Link from "next/link";
import Image from "next/image";
import { ArrowIcon } from "../common/Icons";
import { popular } from "./data";

export default function DestPopular() {
  return (
    <section className="dest-popular">
      <div className="dest-container">
        <p className="dest-eyebrow dest-gold">Most Explored</p>
        <h2 className="dest-h2 dest-blue">Popular Destinations</h2>
        <p className="dest-intro">
          Discover premier global hubs with accelerated diplomatic clearance and
          high-volume consular processing.
        </p>

        <div className="dest-pop-grid">
          {popular.map((item) => (
            <article
              key={item.country}
              className={`dest-pop-card ${item.big ? "dest-pop-big" : ""}`}
            >
              <div className="dest-pop-media">
                <Image
                  src={item.image}
                  alt={item.country}
                  fill
                  sizes="(max-width: 1024px) 100vw, 660px"
                  className="dest-cover"
                />
                <div className="dest-pop-shade" />
                <span className="dest-pop-flag">
                  <span>{item.flag}</span>
                  {item.country}
                </span>
                <div className="dest-pop-caption">
                  <p className="dest-pop-region">{item.region}</p>
                  <h3 className="dest-pop-title">{item.title}</h3>
                </div>
              </div>

              <div className="dest-pop-body">
                <p className="dest-pop-text">{item.text}</p>
                <div className="dest-pop-footer">
                  <ul className="dest-pop-tags">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <Link href={item.href} className="dest-pop-link">
                    {item.big ? "Explore Visa" : "Explore"}
                    <ArrowIcon className="dest-icon-12" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
