"use client";

import { useState } from "react";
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
 
  const [form, setForm] = useState(emptyFilters);
  
  const [applied, setApplied] = useState(emptyFilters);
 
  const [quickSearch, setQuickSearch] = useState("");

  const applyFilters = () => {
    setApplied(form);
    document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
  };

  const clearFilters = () => {
    setForm(emptyFilters);
    setApplied(emptyFilters);
    setQuickSearch("");
  };

  const searchText = (quickSearch || applied.search).trim().toLowerCase();

  const filteredCountries = countries.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(searchText);
    const matchRegion =
      applied.region === "All Regions" || c.region === applied.region;
    const matchCategory =
      applied.category === "All Visa Types" ||
      c.categories.includes(applied.category);
    return matchSearch && matchRegion && matchCategory;
  });

  const isFiltered =
    searchText !== "" ||
    applied.region !== "All Regions" ||
    applied.category !== "All Visa Types";

  return (
    <>
      <SearchPanel
        form={form}
        setForm={setForm}
        applied={applied}
        onApply={applyFilters}
        onClear={clearFilters}
        resultText={
          isFiltered
            ? `Showing ${filteredCountries.length} destinations`
            : "Showing 70+ destinations"
        }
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
