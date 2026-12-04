
import { Suspense } from "react";
import { notFound } from "next/navigation";

import "../../styles/destination-detail.css";

import DdHero from "../../components/destination-detail/DdHero";
import DdOverview from "../../components/destination-detail/DdOverview";
import DdCategories from "../../components/destination-detail/DdCategories";
import DdEligibility from "../../components/destination-detail/DdEligibility";
import DdDocuments from "../../components/destination-detail/DdDocuments";
import DdSteps from "../../components/destination-detail/DdSteps";
import DdEssentials from "../../components/destination-detail/DdEssentials";
import DdPartner from "../../components/destination-detail/DdPartner";
import DdFaq from "../../components/destination-detail/DdFaq";
import DdRelated from "../../components/destination-detail/DdRelated";
import DdCta from "../../components/destination-detail/DdCta";

import {
  getAllSlugs,
  getDestination,
  getRelatedCards,
} from "../../components/destination-detail/data";

// Generate static pages for all destinations
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

// SEO Metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const dest = getDestination(slug);

  if (!dest) {
    return { title: "Destination not found" };
  }

  return {
    title: `${dest.name} Visa & Travel Guidance`,
    description: dest.intro,
    openGraph: {
      title: `${dest.name} Visa & Travel Guidance`,
      description: dest.intro,
      images: [dest.image],
    },
  };
}

// Main page
export default function DestinationDetailPage({ params }) {
  return (
    <Suspense fallback={<div className="dd-page">Loading destination...</div>}>
      <DestinationContent params={params} />
    </Suspense>
  );
}

// Destination content
async function DestinationContent({ params }) {
  const { slug } = await params;

  const dest = getDestination(slug);

  // Unknown destination -> 404
  if (!dest) {
    notFound();
  }

  return (
    <main className="dd-page">
      <DdHero dest={dest} />

      <DdOverview overview={dest.overview} />

      <DdCategories
        name={dest.name}
        categories={dest.categories}
      />

      {dest.eligibility && (
        <DdEligibility eligibility={dest.eligibility} />
      )}

      {dest.documents && (
        <DdDocuments documents={dest.documents} />
      )}

      <DdSteps
        name={dest.name}
        steps={dest.steps}
      />

      <DdEssentials essentials={dest.essentials} />

      {dest.partner && (
        <DdPartner partner={dest.partner} />
      )}

      <DdFaq
        title={dest.faqTitle}
        faqs={dest.faqs}
      />

      <DdRelated cards={getRelatedCards(dest.related)} />

      <DdCta cta={dest.cta} />
    </main>
  );
}
