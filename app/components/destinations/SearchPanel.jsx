import { useState } from "react";
import { RefreshIcon, FilterIcon, SearchIcon } from "../common/Icons";
import { categoryOptions, passportOptions, regionOptions } from "./data";

export default function SearchPanel({
  initialFilters,
  applied,
  onApply,
  onClear,
  resultText,
}) {
  const [form, setForm] = useState(initialFilters);

  const update = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply(form);
  };

  return (
    <section className="dest-search">
      <div className="dest-container">
        <form className="dest-search-card" onSubmit={handleSubmit}>
          <div className="dest-search-row">
            <label className="dest-field">
              <span className="dest-label">Search Country</span>
              <span className="dest-input-wrap">
                <SearchIcon className="dest-input-icon" />
                <input
                  type="text"
                  className="dest-input dest-input-search"
                  placeholder="e.g. United Kingdom, Japan..."
                  value={form.search}
                  onChange={(e) => update("search", e.target.value)}
                />
              </span>
            </label>

            <label className="dest-field">
              <span className="dest-label">Geographic Region</span>
              <select
                className="dest-input"
                value={form.region}
                onChange={(e) => update("region", e.target.value)}
              >
                {regionOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>

            <label className="dest-field">
              <span className="dest-label">Visa Category</span>
              <select
                className="dest-input"
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
              >
                {categoryOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>

            <label className="dest-field">
              <span className="dest-label">My Citizenship</span>
              <select
                className="dest-input"
                value={form.passport}
                onChange={(e) => update("passport", e.target.value)}
              >
                {passportOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>

            <div className="dest-search-buttons">
              <button type="submit" className="dest-btn-apply">
                <FilterIcon className="dest-icon-14" />
                Apply
              </button>
              <button type="button" className="dest-btn-clear" onClick={onClear}>
                <RefreshIcon className="dest-icon-12" />
                Clear
              </button>
            </div>
          </div>

          <div className="dest-chips-row">
            <span className="dest-chips-label">Active Criteria:</span>
            <span className="dest-chip dest-chip-blue">
              Region: {applied.region}
            </span>
            <span className="dest-chip dest-chip-blue">
              Category:{" "}
              {applied.category === "All Visa Types"
                ? "All Visas"
                : applied.category}
            </span>
            <span className="dest-chip dest-chip-grey">
              Passport: {applied.passport}
            </span>
            <span className="dest-chips-count">{resultText}</span>
          </div>
        </form>
      </div>
    </section>
  );
}
