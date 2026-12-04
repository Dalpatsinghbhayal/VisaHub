import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, CheckCircleIcon } from "../common/Icons";

// "Get Your Travel Documents Ready" — photo + 8 document tiles
export default function VcDocuments({ documents }) {
  return (
    <section className="vc-documents" aria-labelledby="vc-docs-title">
      <div className="vc-container vc-split">
        <div className="vc-photo vc-docs-photo">
          <Image src={documents.image} alt={documents.imageAlt} fill sizes="(max-width: 1024px) 100vw, 462px" className="vc-cover" />
          <span className="vc-photo-tag">
            <CheckCircleIcon className="vc-icon-12" />
            {documents.tag}
          </span>
        </div>

        <div>
          <p className="vc-eyebrow">Document Preparation</p>
          <h2 id="vc-docs-title" className="vc-h2">Get Your Travel Documents Ready</h2>
          <p className="vc-intro vc-intro-left">
            Organising your dossier in advance minimizes administrative friction and
            ensures pre-submission dossier precision across official visa review centers.
          </p>

          <ul className="vc-doc-grid">
            {documents.items.map((d) => (
              <li key={d.title}>
                <span className="vc-doc-title">
                  <CheckCircleIcon className="vc-icon-16" />
                  {d.title}
                </span>
                <span className="vc-doc-text">{d.text}</span>
              </li>
            ))}
          </ul>

          <Link href="/destinations" className="vc-btn vc-btn-yellow vc-docs-btn">
            Explore Full Destination Requirements
            <ArrowIcon className="vc-icon-12" />
          </Link>
        </div>
      </div>
    </section>
  );
}
