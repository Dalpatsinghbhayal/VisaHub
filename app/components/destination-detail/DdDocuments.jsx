import Image from "next/image";
import { CheckCircleIcon, DownloadIcon } from "../common/Icons";

// "Core Documents You May Need" — photo + checklist
export default function DdDocuments({ documents }) {
  return (
    <section className="dd-documents" aria-labelledby="dd-docs-title">
      <div className="dd-container dd-split">
        <div className="dd-photo dd-docs-photo">
          <Image src={documents.image} alt={documents.imageAlt} fill sizes="(max-width: 1024px) 100vw, 462px" className="dd-cover" />
          <span className="dd-photo-tag">
            <span className="dd-green-dot" aria-hidden="true" />
            {documents.tag}
          </span>
        </div>

        <div>
          <p className="dd-eyebrow">Prepare Your Documents</p>
          <h2 id="dd-docs-title" className="dd-h2">Core Documents You May Need</h2>
          <p className="dd-intro dd-left">
            Consular dossiers require structured organization to eliminate
            ambiguity and prevent submission delays or refusal notices.
          </p>

          <ul className="dd-doc-list">
            {documents.items.map((item) => (
              <li key={item.title}>
                <CheckCircleIcon className="dd-icon-16" />
                <span>
                  <span className="dd-doc-title">{item.title}</span>
                  <span className="dd-doc-text">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>

          {documents.checklistPdf && (
            <a href={documents.checklistPdf} className="dd-download" download>
              <DownloadIcon className="dd-icon-16" />
              Download Structured Document Checklist (PDF)
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
