import { Suspense } from "react";
import "../styles/help-center.css";
import HelpHero from "../components/help/HelpHero";
import HelpSearch from "../components/help/HelpSearch";
import HelpCategories from "../components/help/HelpCategories";
import HelpFaq from "../components/help/HelpFaq";
import { SearchWithQuery, FaqWithFilters } from "../components/help/HelpFilters";
import HelpResources from "../components/help/HelpResources";
import HelpSupport from "../components/help/HelpSupport";
import HelpCta from "../components/help/HelpCta";

// SEO: title and description for this page
export const metadata = {
  title: "Help Center",
  description:
    "Search answers about visa requirements, documents, processing times and application status, or contact The Visa Hub team.",
};

// URL: /help-center   (filters: /help-center?topic=documents  /help-center?q=schengen)
// Only the search box and FAQ read the URL, so only they sit inside <Suspense>.
// The fallback shows the full FAQ, so the page is never empty.
export default function HelpCenterPage({ searchParams }) {
  return (
    <main className="hc-page">
      <HelpHero
        search={
          <Suspense fallback={<HelpSearch />}>
            <SearchWithQuery searchParams={searchParams} />
          </Suspense>
        }
      />
      <HelpCategories />
      <Suspense fallback={<HelpFaq />}>
        <FaqWithFilters searchParams={searchParams} />
      </Suspense>
      <HelpResources />
      <HelpSupport />
      <HelpCta />
    </main>
  );
}
