import { Suspense } from "react";
import "../styles/track.css";
import TrackHero from "../components/track/TrackHero";
import TrackPanel from "../components/track/TrackPanel";
import TrackGlossary from "../components/track/TrackGlossary";
import TrackHelp from "../components/track/TrackHelp";
import TrackFaq from "../components/track/TrackFaq";
import TrackCta from "../components/track/TrackCta";
import { getDemoRecord } from "./records";

// SEO: personal status page — keep it out of Google
export const metadata = {
  title: "Track Your Visa Application",
  description: "Check the status of your Visa Hub application with your reference number.",
  robots: { index: false, follow: false },
};

const REFERENCE = /^(THV|TVH)-\d{4}-\d{4}$/i;

/* Reads ?ref=... (sent by the tracker form on the How It Works page)
   and fills the reference box. Only a valid-looking code is used. */
async function PanelWithRef({ searchParams }) {
  const { ref } = await searchParams;
  const defaultReference = typeof ref === "string" && REFERENCE.test(ref) ? ref.toUpperCase() : "";
  return <TrackPanel demoRecord={getDemoRecord()} defaultReference={defaultReference} />;
}

// URL: /track   or   /track?ref=THV-2026-8492
export default function TrackPage({ searchParams }) {
  return (
    <main className="tr-page">
      <TrackHero />
      {/* Suspense: reading the URL happens at request time */}
      <Suspense fallback={<TrackPanel demoRecord={getDemoRecord()} />}>
        <PanelWithRef searchParams={searchParams} />
      </Suspense>
      <TrackGlossary />
      <TrackHelp />
      <TrackFaq />
      <TrackCta />
    </main>
  );
}
