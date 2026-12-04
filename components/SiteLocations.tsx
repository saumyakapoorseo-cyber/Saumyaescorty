import Link from "next/link";
import { locations } from "@/lib/data";

export default function SiteLocations() {
  return (
    <section className="site-locations-section" aria-labelledby="site-locations-title">
      <div className="wrap">
        <div className="site-locations-heading">
          <div>
            <div className="eyebrow">BENGALURU CITY GUIDE</div>
            <h2 id="site-locations-title">Explore all neighbourhoods</h2>
            <p>Browse the directory by location.</p>
          </div>
          <Link href="/location.html" className="site-locations-link">
            VIEW LOCATIONS INDEX <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <ul className="site-locations-grid">
          {locations.map((location, index) => (
            <li key={location.slug}>
              <Link href={`/location/${location.slug}.html`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{location.title}</b>
                <i aria-hidden="true">↗</i>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
