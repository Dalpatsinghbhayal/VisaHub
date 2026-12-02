import Link from "next/link";
import { ArrowDownIcon, InfoIcon } from "../common/Icons";
import { comparison, services } from "./data";

// Look up a service icon by id (reuses the icons defined in data.js)
const iconFor = (id) => services.find((s) => s.id === id)?.Icon;

export default function VsCompare() {
  return (
    <section className="svc-compare" aria-labelledby="svc-compare-title">
      <div className="svc-container">
        <div className="svc-center-head">
          <p className="svc-eyebrow">Category Comparison</p>
          <h2 id="svc-compare-title" className="svc-h2 svc-h2-bold">
            Which Visa Service Do You Need?
          </h2>
          <p className="svc-intro">
            Explore how our visa services align with your travel objectives.
            Requirements vary by destination sovereign laws, nationality, and
            individual itinerary.
          </p>
        </div>

        {/* The wrapper scrolls sideways on small screens instead of squashing the table */}
        <div className="svc-table-wrap" role="region" aria-label="Visa services comparison" tabIndex={0}>
          <table className="svc-table">
            <thead>
              <tr>
                <th scope="col">Visa Category</th>
                <th scope="col">Primary Travel Purpose</th>
                <th scope="col">Typical Supporting Information</th>
                <th scope="col" className="svc-table-next">Next Step</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => {
                const Icon = iconFor(row.id);
                const isConsult = row.id === "consultation";
                return (
                  <tr key={row.id}>
                    <th scope="row">
                      <span className="svc-table-cat">
                        {Icon && <Icon className="svc-icon-16" />}
                        {row.label}
                      </span>
                    </th>
                    <td>{row.purpose}</td>
                    <td>{row.info}</td>
                    <td className="svc-table-next">
                      <Link
                        href={`#${row.id}`}
                        className={`svc-table-link ${isConsult ? "svc-table-link-gold" : ""}`}
                      >
                        {isConsult ? "Book" : "Details"}
                        <ArrowDownIcon className="svc-icon-12" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="svc-notice">
          <InfoIcon className="svc-icon-16" />
          <p>
            <strong>Important Legal Notice:</strong> Visa eligibility rules,
            document requirements, and processing timelines vary by sovereign
            destination and passport citizenship. Official decisions rest solely
            with destination immigration authorities and consular officers.
          </p>
        </div>
      </div>
    </section>
  );
}
