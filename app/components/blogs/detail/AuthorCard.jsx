import Link from "next/link";

// "Written by" box at the end of the article
export default function AuthorCard({ post }) {
  return (
    <div className="bd-author-card">
      <span className="bd-author-big" aria-hidden="true">{post.initials}</span>
      <div>
        <p className="bd-author-card-name">
          Written by {post.author}
          <span className="bd-verified-chip">Consular Verified</span>
        </p>
        {post.authorBio && <p className="bd-author-bio">{post.authorBio}</p>}
        <p className="bd-author-links">
          <Link href="/about">View Contributor Roster</Link>
          <span className="bd-dot" aria-hidden="true" />
          <Link href="/about">Editorial Integrity Guidelines</Link>
        </p>
      </div>
    </div>
  );
}
