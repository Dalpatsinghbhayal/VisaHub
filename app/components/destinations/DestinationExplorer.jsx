"use client";

import { useDeferredValue, useMemo, useState } from "react";
import SearchPanel from "./SearchPanel";
import DestDirectory from "./DestDirectory";
import { countries } from "./data";

const emptyFilters = {
  search: "",
  region: "All Regions",
  category: "All Visa Types",
  passport: "All Passports",
};

export default function DestinationExplorer({ children }) {
  const [applied, setApplied] = useState(emptyFilters);
  const [quickSearch, setQuickSearch] = useState("");
  const [resetCount, setResetCount] = useState(0);

  const deferredQuickSearch = useDeferredValue(quickSearch);

  const applyFilters = (nextForm) => {
    setApplied({ ...nextForm });
    document.getElementById("directory")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const clearFilters = () => {
    setApplied({ ...emptyFilters });
    setQuickSearch("");
    setResetCount((c) => c + 1);
  };

  const searchText = (deferredQuickSearch || applied.search)
    .trim()
    .toLowerCase();

  const filteredCountries = useMemo(
    () =>
      countries.filter((country) => {
        const matchSearch = country.name.toLowerCase().includes(searchText);

        const matchRegion =
          applied.region === "All Regions" || country.region === applied.region;

        const matchCategory =
          applied.category === "All Visa Types" ||
          country.categories?.includes(applied.category);

        return matchSearch && matchRegion && matchCategory;
      }),
    [searchText, applied.region, applied.category]
  );

  return (
    <>
      <SearchPanel
        key={resetCount}
        initialFilters={emptyFilters}
        applied={applied}
        onApply={applyFilters}
        onClear={clearFilters}
        resultText={`Showing ${filteredCountries.length} destinations`}
      />

      {children}

      <DestDirectory
        countries={filteredCountries}
        quickSearch={quickSearch}
        setQuickSearch={setQuickSearch}
        onClear={clearFilters}
      />
    </>
  );
}
