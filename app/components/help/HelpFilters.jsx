import HelpSearch from "./HelpSearch";
import HelpFaq from "./HelpFaq";
import { cleanFilters } from "./data";

/* These two read the URL (?q= and ?topic=).
   page.jsx wraps them in <Suspense> so the rest of the page stays static. */

export async function SearchWithQuery({ searchParams }) {
  const { query } = cleanFilters(await searchParams);
  return <HelpSearch query={query} />;
}

export async function FaqWithFilters({ searchParams }) {
  const { topic, query } = cleanFilters(await searchParams);
  return <HelpFaq topic={topic} query={query} />;
}
