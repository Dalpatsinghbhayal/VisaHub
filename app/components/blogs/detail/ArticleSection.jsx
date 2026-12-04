import CompareCards from "./CompareCards";
import InfoNote from "./InfoNote";
import VisaTable from "./VisaTable";
import Callout from "./Callout";
import ArticleFigure from "./ArticleFigure";
import CheckCards from "./CheckCards";
import AdvisoryBanner from "./AdvisoryBanner";
import SubmissionTimeline from "./SubmissionTimeline";
import DepartureChecklist from "./DepartureChecklist";

// block "type" in posts.js -> component that draws it
const blockComponents = {
  compare: CompareCards,
  note: InfoNote,
  table: VisaTable,
  callout: Callout,
  figure: ArticleFigure,
  checks: CheckCards,
  advisory: AdvisoryBanner,
  timeline: SubmissionTimeline,
  checklist: DepartureChecklist,
};

/* One numbered article section: "01  Heading", paragraph, then its blocks.
   id is used by the "In This Article" links in the sidebar. */
export default function ArticleSection({ section, number }) {
  const headingId = `${section.id}-title`;

  return (
    <section id={section.id} className="bd-section" aria-labelledby={headingId}>
      <h2 id={headingId} className="bd-section-title">
        <span className="bd-number" aria-hidden="true">
          {String(number).padStart(2, "0")}
        </span>
        {section.title}
      </h2>
      <p className="bd-text">{section.text}</p>

      {section.blocks.map((block, i) => {
        const Block = blockComponents[block.type];
        // Unknown type in the data -> skip it instead of crashing
        return Block ? <Block key={i} {...block} /> : null;
      })}
    </section>
  );
}
