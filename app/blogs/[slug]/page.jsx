
import { Suspense } from "react";
import { notFound } from "next/navigation";

import "../../styles/blog-detail.css";

import DetailHeader from "../../components/blogs/detail/DetailHeader";
import ArticleIntro from "../../components/blogs/detail/ArticleIntro";
import ArticleSection from "../../components/blogs/detail/ArticleSection";
import ArticleSidebar from "../../components/blogs/detail/ArticleSidebar";
import AuthorCard from "../../components/blogs/detail/AuthorCard";
import RelatedArticles from "../../components/blogs/detail/RelatedArticles";
import DetailCta from "../../components/blogs/detail/DetailCta";

import {
  getAllSlugs,
  getPost,
  getRelatedCards,
} from "../../components/blogs/detail/posts";

// Generate static blog routes
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

// SEO metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const post = getPost(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [post.image],
    },
  };
}

// Async component: handles dynamic URL data
async function BlogDetailContent({ params }) {
  const { slug } = await params;

  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="bd-page">
      <div className="bd-container">

        <DetailHeader post={post} />

        <div className="bd-layout">

          <article className="bd-article">
            <ArticleIntro paragraphs={post.intro} />

            {post.sections.map((section, i) => (
              <ArticleSection
                key={section.id}
                section={section}
                number={i + 1}
              />
            ))}

            <AuthorCard post={post} />
          </article>

          <ArticleSidebar post={post} />

        </div>
      </div>

      <RelatedArticles cards={getRelatedCards(post.related)} />

      <DetailCta />
    </main>
  );
}

// Synchronous page component
export default function BlogDetailPage({ params }) {
  return (
    <Suspense fallback={<div>Loading article...</div>}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
