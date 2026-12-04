"use client";

import { useState, useTransition } from "react";
import { CheckCircleIcon } from "../common/Icons";
import { BanIcon, SaveIcon } from "./CkIcons";
import CkCategory from "./CkCategory";
import CkSummary from "./CkSummary";
import { categories } from "./data";
import { DEFAULT_PREFS } from "../../cookies/consent";
import { saveCookiePreferences } from "../../cookies/actions";

const same = (a, b) =>
  Boolean(a && b) &&
  a.functional === b.functional &&
  a.analytics === b.analytics &&
  a.marketing === b.marketing;

/* The interactive part of the page: buttons, switches and the summary panel.
   `saved` = choice already stored in the cookie (or null on first visit). */
export default function CookieManager({ saved }) {
  const [prefs, setPrefs] = useState(saved ?? DEFAULT_PREFS);
  const [savedPrefs, setSavedPrefs] = useState(saved);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  // Status for the right panel (derived, no extra state)
  let status = "unsaved";
  if (isPending) status = "saving";
  else if (same(prefs, savedPrefs)) status = "saved";
  else if (savedPrefs) status = "changed";

  function save(next) {
    setPrefs(next);
    setError("");
    startTransition(async () => {
      const result = await saveCookiePreferences(next);
      if (result.ok) setSavedPrefs(result.prefs);
      else setError(result.message);
    });
  }

  function toggle(key) {
    setPrefs((current) => ({ ...current, [key]: !current[key] }));
  }

  return (
    <div className="ck-container ck-layout">
      <section className="ck-panel" aria-labelledby="ck-manage-title">
        <h2 id="ck-manage-title" className="ck-h2">Manage Your Cookie Preferences</h2>
        <p className="ck-panel-text">
          Cookies help websites function, remember preferences and understand how visitors
          interact with content. You can review the categories below and manage your preferences.
        </p>

        <div className="ck-actions">
          <button type="button" className="ck-btn ck-btn-gold" disabled={isPending}
            onClick={() => save({ functional: true, analytics: true, marketing: true })}>
            <CheckCircleIcon className="ck-icon-14" />
            Accept All Cookies
          </button>
          <button type="button" className="ck-btn ck-btn-grey" disabled={isPending}
            onClick={() => save({ functional: false, analytics: false, marketing: false })}>
            <BanIcon className="ck-icon-14" />
            Reject Optional Cookies
          </button>
          <button type="button" className="ck-btn ck-btn-navy" disabled={isPending}
            onClick={() => save(prefs)}>
            <SaveIcon className="ck-icon-14" />
            Save My Preferences
          </button>
        </div>

        {error && <p className="ck-error" role="alert">{error}</p>}

        <div className="ck-categories">
          {categories.map((category, index) => (
            <CkCategory
              key={category.key}
              category={category}
              number={index + 1}
              checked={category.alwaysActive ? true : prefs[category.key]}
              onToggle={toggle}
              disabled={isPending}
            />
          ))}
        </div>
      </section>

      <CkSummary prefs={prefs} status={status} />
    </div>
  );
}
