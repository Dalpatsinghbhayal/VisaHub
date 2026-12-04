"use client";

/* Search + category filter + article grid + "Load More". */

import { useMemo, useState } from "react";
import { BookOpenIcon, LoaderIcon, SearchIcon } from "../common/Icons";
import BlogCard from "./BlogCard";
import { articles, categories } from "./data";

const PAGE_SIZE = 6; // cards per "page"

export default function BlogExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [saved, setSaved] = useState([]); // slugs of bookmarked articles

  // Filter articles by chip + search text (recalculated only when they change)
  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    return articles.filter((a) => {
      const inCategory = category === "all" || a.category === category;
      const inSearch =
        !text ||
        a.title.toLowerCase().includes(text) ||
        a.excerpt.toLowerCase().includes(text) ||
        a.category.toLowerCase().includes(text);
      return inCategory && inSearch;
    });
  }, [query, category]);

  const shown = filtered.slice(0, visible);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(totalPages, Math.ceil(visible / PAGE_SIZE));
  const hasMore = visible < filtered.length;

  function chooseCategory(value) {
    setCategory(value);
    setVisible(PAGE_SIZE); // start again from page 1
  }

  function toggleSave(slug) {
    setSaved((list) =>
      list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]
    );
  }

  return (
    <section className="blog-explore" aria-labelledby="blog-explore-title">
      <div className="blog-container">
        {/* ---------- Search and filter panel ---------- */}
        <div className="blog-panel">
          <div className="blog-panel-top">
            <div>
              <h2 id="blog-explore-title" className="blog-panel-title">
                Explore Our Latest Articles
              </h2>
              <p className="blog-panel-text">Find useful information for your next journey.</p>
            </div>

            {/* role="search" + label = accessible search box */}
            <div className="blog-search" role="search">
              <SearchIcon className="blog-icon-16" />
              <label htmlFor="blog-search" className="blog-sr-only">
                Search articles
              </label>
              <input
                id="blog-search"
                type="search"
                className="blog-search-input"
                placeholder="Search visa guides, destinations and travel tips..."
                value={query}
                maxLength={80}
                autoComplete="off"
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
              />
            </div>
          </div>

          <div className="blog-chips" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c.value}
                type="button"
                className={`blog-chip ${category === c.value ? "blog-chip-active" : ""}`}
                aria-pressed={category === c.value}
                onClick={() => chooseCategory(c.value)}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* aria-live: screen readers announce the new count after filtering */}
          <p className="blog-count" aria-live="polite">
            <span className="blog-count-dot" aria-hidden="true" />
            Showing {shown.length} featured intelligence{" "}
            {shown.length === 1 ? "article" : "articles"} across 70+ jurisdictions
          </p>
        </div>

        {/* ---------- Article grid ---------- */}
        {shown.length > 0 ? (
          <div className="blog-grid">
            {shown.map((article) => (
              <BlogCard
                key={article.slug}
                article={article}
                saved={saved.includes(article.slug)}
                onToggleSave={() => toggleSave(article.slug)}
              />
            ))}
          </div>
        ) : (
          <p className="blog-empty">
            No articles match your search. Try another keyword or category.
          </p>
        )}

        {/* ---------- Pagination bar ---------- */}
        <div className="blog-pager">
          <p className="blog-pager-text">
            <BookOpenIcon className="blog-icon-16" />
            Page {currentPage} of {totalPages} • {filtered.length} In-Depth Guides Available
          </p>
          <button
            type="button"
            className="blog-more"
            disabled={!hasMore}
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
          >
            <LoaderIcon className="blog-icon-14 blog-more-icon" />
            {hasMore ? "Load More Articles" : "All Articles Loaded"}
          </button>
        </div>
      </div>
    </section>
  );
}
