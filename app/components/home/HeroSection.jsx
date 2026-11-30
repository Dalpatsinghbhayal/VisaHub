"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowIcon,
  BoltIcon,
  CategoryIcon,
  CheckCircleIcon,
  ChevronsIcon,
  FlagIcon,
  PinIcon,
  SearchIcon,
  ShieldIcon,
} from "../common/Icons";

const destinations = [
  "France (Schengen Area)",
  "Japan e-Visa",
  "United Kingdom Visitor",
  "UAE 30/60 Days Express",
  "United States (B1/B2)",
  "Canada Visitor Visa",
  "Australia Visitor Visa",
  "Singapore Visa",
];

const citizenships = [
  "India (Indian Passport)",
  "Nepal (Nepali Passport)",
  "Bangladesh (Bangladeshi Passport)",
  "Sri Lanka (Sri Lankan Passport)",
];

const categories = [
  "Tourist Visa (Holiday & Leisure)",
  "Business Visa",
  "Student Visa",
  "Work Visa",
  "Transit Visa",
];

const trending = [
  "France (Schengen Area)",
  "Japan e-Visa",
  "United Kingdom Visitor",
  "UAE 30/60 Days Express",
];

export default function HeroSection() {
  const router = useRouter();

  const [destination, setDestination] = useState(destinations[0]);
  const [citizenship, setCitizenship] = useState(citizenships[0]);
  const [category, setCategory] = useState(categories[0]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const params = new URLSearchParams({
      destination,
      citizenship,
      category,
    });

    router.push(`/visa-services?${params.toString()}`);
  };

  return (
    <section className="hero-hero">
      <div className="hero-glow-left" aria-hidden="true" />
      <div className="hero-glow-right" aria-hidden="true" />

      <div className="hero-container">

        {/* Hero Content */}
        <div className="hero-header-row">

          {/* Left Content */}
          <div className="hero-left">

            <span className="hero-pill">
              <ShieldIcon className="hero-pill-icon" />
              Trusted Consular Visa Guidance & Official Processing
            </span>

            <h1 className="hero-title">
              Your Journey Begins With{" "}
              <br />
              the <span className="hero-title-accent">Right Visa</span>.
            </h1>

            <p className="hero-description">
              Explore visa options, understand up-to-date travel requirements,
              and receive verified specialist assistance with your application.
              Enjoy fast turnarounds, transparent checklists, and complete peace
              of mind.
            </p>

            <div className="hero-actions">
              <Link href="/visa-services" className="hero-btn-primary">
                Check Visa Requirements
                <ArrowIcon className="hero-btn-icon" />
              </Link>

              <Link href="/how-it-works" className="hero-btn-secondary">
                How It Works
              </Link>
            </div>

          </div>

          {/* Right Image */}
          <div className="hero-right">

            <div className="hero-photo">
              <Image
                src="/img/hero.jpg"
                alt="Traveller walking through an airport terminal"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="hero-photo-img"
                priority
              />

              <div className="hero-photo-gradient" aria-hidden="true" />
            </div>

            {/* Floating Assistance Card */}
            <div className="hero-assist-card">
              <div className="hero-assist-head">
                <div className="hero-assist-icon-box">
                  <ShieldIcon className="hero-assist-icon" />
                </div>
                <div>
                  <p className="hero-assist-title">Expert Visa Assistance</p>
                  <p className="hero-assist-sub">Personalised Guidance</p>
                </div>
              </div>

              <ul className="hero-assist-list">
                <li>
                  <CheckCircleIcon className="hero-check-icon" />
                  Document Review Support
                </li>
                <li>
                  <CheckCircleIcon className="hero-check-icon" />
                  Application Guidance
                </li>
              </ul>

              <Link href="/visa-services" className="hero-assist-link">
                Explore Services
                <ArrowIcon className="hero-assist-link-icon" />
              </Link>
            </div>

          </div>
        </div>

        {/* Search Panel */}
        <div className="hero-search-panel">

          <div className="hero-panel-header">

            <div className="hero-panel-title-wrap">
              <span className="hero-dot" aria-hidden="true" />

              <h2 className="hero-panel-title">
                Where would you like to travel?
              </h2>

              <span className="hero-panel-sub">
                • Fast consular checklist & requirements lookup
              </span>
            </div>

            <span className="hero-badge">
              <BoltIcon className="hero-badge-icon" />
              Instant Eligibility Checker
            </span>

          </div>

          {/* Search Form */}
          <form className="hero-form" onSubmit={handleSubmit}>

            <div className="hero-field hero-field-destination">
              <label htmlFor="destination" className="hero-label">
                <PinIcon className="hero-label-icon" />
                Destination Country
              </label>

              <div className="hero-select-wrap">
                <select
                  id="destination"
                  className="hero-select"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  {destinations.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <ChevronsIcon className="hero-select-icon" />
              </div>
            </div>

            <div className="hero-field hero-field-citizenship">
              <label htmlFor="citizenship" className="hero-label">
                <FlagIcon className="hero-label-icon" />
                My Citizenship
              </label>

              <div className="hero-select-wrap">
                <select
                  id="citizenship"
                  className="hero-select"
                  value={citizenship}
                  onChange={(e) => setCitizenship(e.target.value)}
                >
                  {citizenships.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <ChevronsIcon className="hero-select-icon" />
              </div>
            </div>

            <div className="hero-field hero-field-category">
              <label htmlFor="category" className="hero-label">
                <CategoryIcon className="hero-label-icon" />
                Visa Category
              </label>

              <div className="hero-select-wrap">
                <select
                  id="category"
                  className="hero-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <ChevronsIcon className="hero-select-icon" />
              </div>
            </div>

            <button type="submit" className="hero-submit-btn">
              <SearchIcon className="hero-submit-icon" />
              Explore Visa
            </button>

          </form>

          {/* Trending Destinations */}
          <div className="hero-trending">

            <span className="hero-trending-label">
              Trending Destinations:
            </span>

            {trending.map((item) => (
              <button
                key={item}
                type="button"
                className={`hero-chip ${
                  destination === item ? "hero-chip-active" : ""
                }`}
                onClick={() => setDestination(item)}
              >
                {item}
              </button>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
