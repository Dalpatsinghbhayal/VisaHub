import Link from "next/link";
import {
  ArrowIcon,
  CastleIcon,
  CityIcon,
  GlobeSearchIcon,
  MosqueIcon,
  MountainIcon,
  PagodaIcon,
  SailIcon,
  TreesIcon,
} from "../common/Icons";
import { regions } from "./data";

// data.js me icon ka naam hai, yahan us naam se icon milta hai
const icons = {
  castle: CastleIcon,
  pagoda: PagodaIcon,
  mosque: MosqueIcon,
  city: CityIcon,
  sail: SailIcon,
  trees: TreesIcon,
  mountain: MountainIcon,
};

export default function DestRegions() {
  return (
    <section className="dest-regions">
      <div className="dest-container-wide">
        <p className="dest-eyebrow dest-with-icon">
          <GlobeSearchIcon className="dest-icon-14" />
          Regional Gateways
        </p>
        <h2 className="dest-h2">Explore the World by Region.</h2>
        <p className="dest-intro">
          Select a global region to explore standardized requirements, unified
          border pacts, and regional embassy procedures.
        </p>

        <div className="dest-reg-grid">
          {regions.map((r) => {
            const Icon = icons[r.icon];
            return (
              <article key={r.name} className="dest-reg-card">
                <div className="dest-reg-top">
                  <div className="dest-reg-icon">
                    <Icon className="dest-icon-22" />
                  </div>
                  <span className="dest-reg-count">{r.count}</span>
                </div>
                <h3 className="dest-reg-title">{r.name}</h3>
                <p className="dest-reg-text">{r.text}</p>
                <Link
                  href={`/destinations/region/${r.name.toLowerCase().replace(/ /g, "-")}`}
                  className="dest-reg-link"
                >
                  Explore Region
                  <ArrowIcon className="dest-icon-12" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
