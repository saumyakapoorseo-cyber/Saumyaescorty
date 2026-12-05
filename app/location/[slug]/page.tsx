import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProfileGrid from "@/components/ProfileGrid";
import { locationSlugForArea, locations, profiles } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locations.map((location) => ({ slug: `${location.slug}.html` }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug.replace(/\.html$/, ""));
  if (!location) return { title: "Location", robots: { index: false, follow: false } };
  return createPageMetadata({
    title: `${location.title} location guide`,
    description: `Explore ${location.title}, Bengaluru, through this location guide and nearby directory profile examples.`,
    path: `/location/${location.slug}.html`,
  });
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug.replace(/\.html$/, ""));
  if (!location) notFound();

  const shown = profiles.filter((profile) => locationSlugForArea(profile.area) === location.slug);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow"><Link href="/location.html">LOCATIONS</Link> / BENGALURU</div>
          <h1 className="page-title">{location.title}</h1>
          <p className="muted">Location directory page · {shown[0]?.City ?? "Bengaluru"}</p>
          <div className="location-detail-image">
            <Image src={location.image} alt={`${location.title}, Bengaluru`} fill priority sizes="(max-width: 700px) 100vw, 1180px" />
          </div>
        </div>
      </section>
      <section className="page-content wrap">
        <div className="location-summary">
          <h2>About {location.title}</h2>
          <p>{location.summary}</p>
        </div>
        <div className="section-head">
          <div><div className="eyebrow">LOCATION INDEX</div><h2>Profiles in {location.title}</h2></div>
          <span className="muted">{shown.length} entries</span>
        </div>
        {shown.length
          ? <ProfileGrid items={shown} />
          : <div className="panel empty-state">No profiles are currently assigned to this location. <Link href="/call-girls.html">Browse all profiles →</Link></div>}
        <div className="article-bottom"><Link className="btn alt" href="/location.html">← All locations</Link></div>
      </section>
    </>
  );
}
