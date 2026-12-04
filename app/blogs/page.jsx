import "../styles/blogs.css";
import BlogHero from "../components/blogs/BlogHero";
import BlogExplorer from "../components/blogs/BlogExplorer";
import BlogCta from "../components/blogs/BlogCta";
import BlogNewsletter from "../components/blogs/BlogNewsletter";

// SEO: title and description for this page
export const metadata = {
  title: "Blogs",
  description:
    "Visa guides, destination insights and travel tips from The Visa Hub journal to help you prepare for your next international journey.",
};

// URL: /blogs  (Navbar and Footer come from the root layout)
// Only BlogExplorer is a Client Component (search + filter);
// everything else is rendered on the server.
export default function BlogsPage() {
  return (
    <main className="blog-page">
      <BlogHero />
      <BlogExplorer />
      <BlogCta />
      <BlogNewsletter />
    </main>
  );
}
