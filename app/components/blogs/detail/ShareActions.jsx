"use client";

/* Copy link / share / email / print buttons.
   Client Component because it uses browser APIs
   (clipboard, navigator.share, window.print).
   variant="bar"     -> top author bar (Copy Link, share, mail, print)
   variant="sidebar" -> sidebar "Share Intelligence" (share, mail, copy) */

import { useState } from "react";
import { CopyIcon, GlobeIcon, LinkIcon, MailIcon, PrintIcon, ShareIcon } from "../../common/Icons";

export default function ShareActions({ title, variant = "bar" }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (old browser / no permission): do nothing
    }
  }

  async function share() {
    // Native share sheet on phones; copy the link everywhere else
    if (navigator.share) {
      try {
        await navigator.share({ title, url: window.location.href });
      } catch {
        // User closed the share sheet
      }
    } else {
      copyLink();
    }
  }

  function email() {
    // encodeURIComponent keeps special characters in the title safe
    const subject = encodeURIComponent(title);
    const body = encodeURIComponent(window.location.href);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }

  if (variant === "sidebar") {
    return (
      <div className="bd-share-icons">
        <button type="button" className="bd-icon-btn" onClick={share} aria-label="Share this article">
          <GlobeIcon className="bd-icon-16" />
        </button>
        <button type="button" className="bd-icon-btn" onClick={email} aria-label="Share by email">
          <MailIcon className="bd-icon-16" />
        </button>
        <button type="button" className="bd-icon-btn" onClick={copyLink} aria-label={copied ? "Link copied" : "Copy link"}>
          <CopyIcon className="bd-icon-16" />
        </button>
      </div>
    );
  }

  return (
    <div className="bd-actions">
      <button type="button" className="bd-action bd-action-text" onClick={copyLink}>
        <LinkIcon className="bd-icon-14" />
        {/* aria-live: screen readers hear "Copied!" */}
        <span aria-live="polite">{copied ? "Copied!" : "Copy Link"}</span>
      </button>
      <button type="button" className="bd-action" onClick={share} aria-label="Share this article">
        <ShareIcon className="bd-icon-16" />
      </button>
      <button type="button" className="bd-action" onClick={email} aria-label="Share by email">
        <MailIcon className="bd-icon-16" />
      </button>
      <button type="button" className="bd-action" onClick={() => window.print()} aria-label="Print this article">
        <PrintIcon className="bd-icon-16" />
      </button>
    </div>
  );
}
