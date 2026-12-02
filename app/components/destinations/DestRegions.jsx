import Link from "next/link";
import { getPrefetchSetting } from "../../lib/routes";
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

// Map region icon names to their corresponding components.
const icons = {
  castle: CastleIcon,
  pagoda: PagodaIcon,
  mosque: MosqueIcon,
  city: CityIcon,
  sail: SailIcon,
  trees: TreesIcon,
  mountain: MountainIcon,
};

const toSlug = (value) => value.toLowerCase().trim().replace(/\s+/g, "-");

export default function DestRegions() {
  return (
    <section className="dest-regions" aria-labelledby="dest-regions-title">
      <div className="dest-container-wide">
        <p className="dest-eyebrow dest-with-icon">
          <GlobeSearchIcon className="dest-icon-14" aria-hidden="true" />
          Regional Gateways
        </p>

        <h2 className="dest-h2" id="dest-regions-title">
          Explore the World by Region.
        </h2>

        <p className="dest-intro">
          Explore destinations by region and discover relevant visa
          requirements, travel guidelines, and application information.
        </p>

        <div className="dest-reg-grid">
          {regions.map((region) => {
            const RegionIcon = icons[region.icon];

            return (
              <article key={region.name} className="dest-reg-card">
                <div className="dest-reg-top">
                  <div className="dest-reg-icon">
                    {RegionIcon ? (
                      <RegionIcon className="dest-icon-22" aria-hidden="true" />
                    ) : null}
                  </div>

                  <span className="dest-reg-count">{region.count}</span>
                </div>

                <h3 className="dest-reg-title">{region.name}</h3>

                <p className="dest-reg-text">{region.text}</p>

                <Link
                  href={`/destinations/region/${toSlug(region.name)}`}
                  prefetch={getPrefetchSetting(
                    `/destinations/region/${toSlug(region.name)}`
                  )}
                  className="dest-reg-link"
                >
                  Explore Region
                  <ArrowIcon className="dest-icon-12" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
