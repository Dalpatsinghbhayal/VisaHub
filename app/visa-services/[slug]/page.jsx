import { Suspense } from "react";
import { notFound } from "next/navigation";

import "../../styles/visa-category.css";

import VcHero from "../../components/visa-category/VcHero";
import VcAbout from "../../components/visa-category/VcAbout";
import VcPurposes from "../../components/visa-category/VcPurposes";
import VcDestinations from "../../components/visa-category/VcDestinations";
import VcRequirements from "../../components/visa-category/VcRequirements";
import VcDocuments from "../../components/visa-category/VcDocuments";
import VcSteps from "../../components/visa-category/VcSteps";
import VcGuidance from "../../components/visa-category/VcGuidance";
import VcNotice from "../../components/visa-category/VcNotice";
import VcFaq from "../../components/visa-category/VcFaq";
import VcOtherServices from "../../components/visa-category/VcOtherServices";
import VcCta from "../../components/visa-category/VcCta";

import { getAllSlugs, getCategory } from "../../components/visa-category/data";

// Generate static pages
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

// SEO Metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const cat = getCategory(slug);

  if (!cat) {
    return { title: "Visa service not found" };
  }

  return {
    title: `${cat.name} Assistance`,
    description: cat.intro,
    openGraph: {
      title: `${cat.name} Assistance`,
      description: cat.intro,
      images: [cat.image],
    },
  };
}

// Main Page
export default function VisaCategoryPage({ params }) {
  return (
    <Suspense
      fallback={<div className="vc-page">Loading visa category...</div>}
    >
      <VisaCategoryContent params={params} />
    </Suspense>
  );
}

// Async Content Component
async function VisaCategoryContent({ params }) {
  const { slug } = await params;

  const cat = getCategory(slug);

  // Unknown visa type -> 404
  if (!cat) {
    notFound();
  }

  return (
    <main className="vc-page">
      <VcHero cat={cat} />

      <VcAbout about={cat.about} points={cat.points} name={cat.name} />

      <VcPurposes purposes={cat.purposes} />

      <VcDestinations destinations={cat.destinations} />

      <VcRequirements
        requirements={cat.requirements}
        notice={cat.requirementsNotice}
      />

      {cat.documents && <VcDocuments documents={cat.documents} />}

      <VcSteps name={cat.name} steps={cat.steps} />

      {cat.guidance && <VcGuidance guidance={cat.guidance} />}

      {cat.notice && <VcNotice notice={cat.notice} />}

      <VcFaq title={cat.faqTitle} faqs={cat.faqs} />

      <VcOtherServices currentSlug={cat.slug} />

      <VcCta cta={cat.cta} applyLabel={cat.applyLabel} />
    </main>
  );
}
