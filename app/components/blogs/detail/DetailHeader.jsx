import Link from "next/link";
import Image from "next/image";
import { BadgeCheckIcon, ClockIcon, ShieldIcon } from "../../common/Icons";
import ShareActions from "./ShareActions";

/* Top of the article: breadcrumb, badges, title, lead,
   author bar and the big hero photo. */
export default function DetailHeader({ post }) {
  return (
    <header className="bd-header">
      {/* ---------- Breadcrumb ---------- */}
      <nav aria-label="Breadcrumb">
        <ol className="bd-breadcrumb">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/blogs">The Visa Hub Journal</Link></li>
          <li><Link href="/blogs">{post.category}</Link></li>
          <li aria-current="page">{post.breadcrumb}</li>
        </ol>
      </nav>

      {/* ---------- Badge + dossier id ---------- */}
      <div className="bd-badges">
        <span className="bd-badge">
          <ShieldIcon className="bd-icon-12" />
          {post.badge}
        </span>
        {post.dossierId && <span className="bd-dossier">Dossier ID: {post.dossierId}</span>}
      </div>

      <h1 className="bd-title">{post.title}</h1>
      <p className="bd-lead">{post.excerpt}</p>

      {/* ---------- Author bar + hero photo ---------- */}
      <div className="bd-hero">
        <div className="bd-author-bar">
          <div className="bd-author">
            <span className="bd-avatar" aria-hidden="true">{post.initials}</span>
            <div>
              <p className="bd-author-name">
                {post.author}
                <BadgeCheckIcon className="bd-icon-16 bd-verified" />
              </p>
              <p className="bd-author-meta">
                {post.published && (
                  <>
                    <time dateTime={post.publishedIso} className="bd-teal">{post.published}</time>
                    <span className="bd-dot" aria-hidden="true" />
                    <br />
                  </>
                )}
                {post.updated && (
                  <>
                    Updated: <time dateTime={post.updatedIso}>{post.updated}</time>
                    <span className="bd-dot" aria-hidden="true" />
                    <br />
                  </>
                )}
                <span className="bd-teal bd-inline">
                  <ClockIcon className="bd-icon-12" />
                  {post.readTime}
                </span>
              </p>
            </div>
          </div>

          <ShareActions title={post.title} />
        </div>

        <figure className="bd-hero-figure">
          {/* priority: the biggest image above the fold */}
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1216px"
            className="bd-cover"
          />
          {post.caption && (
            <figcaption className="bd-hero-caption">
              <span>{post.caption}</span>
              <span className="bd-hero-place">{post.captionPlace}</span>
            </figcaption>
          )}
        </figure>
      </div>
    </header>
  );
}
