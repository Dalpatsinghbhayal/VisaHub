import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, BookmarkIcon } from "../common/Icons";

/* One article card.
   "saved" and "onToggleSave" come from BlogExplorer (bookmark state). */
export default function BlogCard({ article, saved, onToggleSave }) {
  const href = `/blogs/${article.slug}`;

  return (
    <article className="blog-card">
      <div className="blog-card-photo">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 363px"
          className="blog-cover"
        />
        <span className="blog-card-tag">{article.category}</span>
      </div>

      <div className="blog-card-body">
        <p className="blog-card-meta">
          {article.readTime}
          <span className="blog-meta-dot" aria-hidden="true" />
          <span className="blog-card-label">{article.tag}</span>
        </p>

        <h3 className="blog-card-title">
          <Link href={href}>{article.title}</Link>
        </h3>
        <p className="blog-card-text">{article.excerpt}</p>

        <div className="blog-card-foot">
          <Link href={href} className="blog-card-link" aria-label={`Read guide: ${article.title}`}>
            Read Guide
            <ArrowIcon className="blog-icon-12" />
          </Link>
          <button
            type="button"
            className="blog-save"
            aria-pressed={saved}
            aria-label={saved ? "Remove bookmark" : "Bookmark this article"}
            onClick={onToggleSave}
          >
            <BookmarkIcon className="blog-icon-16" />
          </button>
        </div>
      </div>
    </article>
  );
}
