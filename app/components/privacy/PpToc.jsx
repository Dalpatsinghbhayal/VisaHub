"use client";

import { useEffect, useState } from "react";
import { ListCheckIcon, PrintIcon, DownloadIcon, MailIcon } from "../common/Icons";
import { tocItems, policyInfo } from "./data";

// Sticky left menu. Highlights the section you are reading
// (IntersectionObserver = cheap, no scroll listener).
export default function PpToc() {
  const [active, setActive] = useState(tocItems[0].id);

  useEffect(() => {
    const sections = tocItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    // A section becomes "active" when its top enters the upper part of the screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-110px 0px -65% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const pdfHref = `mailto:${policyInfo.email}?subject=${encodeURIComponent("Privacy Policy - PDF Request")}`;

  return (
    <aside className="pp-aside">
      <nav className="pp-toc" aria-label="On this page">
        <div className="pp-toc-head">
          <span className="pp-toc-title">
            <ListCheckIcon className="pp-icon-14" />
            On This Page
          </span>
          <span className="pp-toc-count">{tocItems.length} Sections</span>
        </div>

        <ol className="pp-toc-list">
          {tocItems.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={item.id === active ? "pp-toc-link pp-toc-active" : "pp-toc-link"}
                aria-current={item.id === active ? "location" : undefined}
              >
                {String(index + 1).padStart(2, "0")}. {item.label}
              </a>
            </li>
          ))}
        </ol>

        <div className="pp-toc-actions">
          <button type="button" className="pp-toc-btn pp-toc-print" onClick={() => window.print()}>
            <PrintIcon className="pp-icon-14" />
            Print Legal Policy
          </button>
          <a href={pdfHref} className="pp-toc-btn pp-toc-pdf">
            <DownloadIcon className="pp-icon-14" />
            Request PDF Dossier
          </a>
        </div>
      </nav>

      <div className="pp-dpo">
        <p className="pp-dpo-label">Data Protection Officer</p>
        <a href={`mailto:${policyInfo.email}`} className="pp-dpo-mail">
          <MailIcon className="pp-icon-14" />
          {policyInfo.email}
        </a>
        <p className="pp-dpo-sla">Response SLA: 2 business days</p>
      </div>
    </aside>
  );
}
