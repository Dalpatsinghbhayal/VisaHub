"use client";

import { useEffect, useState } from "react";
import { ListCheckIcon, ChevronRightIcon, PrintIcon, ArrowUpRightIcon, FileTextIcon } from "../common/Icons";
import { tocItems, termsInfo } from "./data";

// Sticky left menu + document actions.
// Highlights the section on screen (IntersectionObserver, no scroll listener).
export default function TsToc() {
  const [active, setActive] = useState(tocItems[0].id);

  useEffect(() => {
    const sections = tocItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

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

  return (
    <aside className="ts-aside">
      <nav className="ts-card ts-toc" aria-label="On this page">
        <div className="ts-toc-head">
          <span className="ts-toc-title">
            <ListCheckIcon className="ts-icon-16" />
            On This Page
          </span>
          <span className="ts-toc-count">{tocItems.length} Sections</span>
        </div>

        <ol className="ts-toc-list">
          {tocItems.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={item.id === active ? "ts-toc-link ts-toc-active" : "ts-toc-link"}
                aria-current={item.id === active ? "location" : undefined}
              >
                <span>
                  {String(index + 1).padStart(2, "0")}.&nbsp; {item.label}
                </span>
                <ChevronRightIcon className="ts-icon-12" />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="ts-card ts-actions">
        <p className="ts-label">Document Actions</p>
        <button type="button" className="ts-action" onClick={() => window.print()}>
          <span><PrintIcon className="ts-icon-14" /> Print Legal Terms</span>
          <ArrowUpRightIcon className="ts-icon-12 ts-muted" />
        </button>
        <a href={termsInfo.pdfUrl} className="ts-action" download>
          <span><FileTextIcon className="ts-icon-14" /> Download Official PDF</span>
          <span className="ts-action-size">{termsInfo.pdfSize}</span>
        </a>

        <div className="ts-desk">
          <p className="ts-label">Consular Inquiries Desk</p>
          <a href={`mailto:${termsInfo.legalEmail}`} className="ts-desk-mail">{termsInfo.legalEmail}</a>
          <p className="ts-desk-sla">
            <span className="ts-desk-dot" aria-hidden="true" />
            Standard Response SLA: 2 business days
          </p>
        </div>
      </div>
    </aside>
  );
}
