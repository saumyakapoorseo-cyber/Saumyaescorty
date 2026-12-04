import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactActions } from "@/components/ContactActions";
import { profiles } from "@/lib/data";

export function generateStaticParams() {
  return profiles.map((profile) => ({ slug: `${profile.slug}.html` }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = profiles.find((item) => item.slug === slug.replace(/\.html$/, ""));
  return { title: profile ? `${profile.name} | Sample profile` : "Profile" };
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = profiles.find((item) => item.slug === slug.replace(/\.html$/, ""));
  if (!profile) notFound();

  const additionalDetails = [
    ["Availability", profile.Availability],
    ["Height", profile.Height ? `${profile.Height} cm` : undefined],
    ["Breast size", profile.BreastSize],
    ["Dress size", profile.DressSize],
    ["Nationality", profile.Nationality],
    ["City", profile.City],
  ].filter(([, value]) => Boolean(value)) as [string, string][];

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">
            <Link href="/call-girls.html">PROFILES</Link> / SAMPLE PROFILE
          </div>
          <h1 className="page-title">{profile.name}</h1>
          <p className="muted">{profile.City} · {profile.area}</p>
        </div>
      </section>
      <section className="page-content wrap">
        <div className="profile-detail">
          <div>
            <div className="profile-detail-art">
              <Image
                src={profile.image}
                alt={`Illustrative sample image, not verified as ${profile.name}`}
                fill
                priority
                sizes="(max-width: 700px) 100vw, 60vw"
              />
              <small>SAMPLE IMAGE · NOT A VERIFIED PORTRAIT</small>
            </div>
            <div className="detail-intro">
              <div className="eyebrow">PROFILE OVERVIEW</div>
              <h2>{profile.name}</h2>
              {/* <p className="muted">
                A fictional profile used to demonstrate the layout and navigation of this directory website.
                This entry does not represent a real individual.
              </p> */}
            </div>
          </div>
          <aside className="panel">
            <div className="eyebrow">SAMPLE DETAILS</div>
            <dl className="details-list">
              <div><dt>Display name</dt><dd>{profile.name}</dd></div>
              <div><dt>Age</dt><dd>{profile.age} · fictional data</dd></div>
              <div><dt>Neighbourhood</dt><dd>{profile.area}</dd></div>
              <div><dt>Languages</dt><dd>{profile.languages.join(", ")}</dd></div>
              {additionalDetails.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
              <div><dt>Listing status</dt><dd>Demonstration only</dd></div>
            </dl>
            {profile.Rates && profile.Rates.length > 0 && (
              <div className="profile-rates">
                <h3>Rates</h3>
                <div className="profile-rates-scroll">
                  <table>
                    <thead><tr><th>Duration</th><th>Incall</th><th>Outcall</th></tr></thead>
                    <tbody>
                      {profile.Rates.map((rate, index) => (
                        <tr key={`${rate.Duration}-${index}`}>
                          <td>{rate.Duration}</td><td>{rate.Incall}</td><td>{rate.Outcall}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            <ContactActions
              phone={profile.Phone}
              whatsapp={profile.WhatsApp}
              name={profile.name}
              demo={profile.ContactDemo}
            />
            <Link className="btn" href="/contact-us.html">Contact site administrator</Link>
          </aside>
        </div>
        <p className="notice">
          Names and details are fictional. The sample image is not verified as depicting the named profile.
          Publish identifiable images only with documented rights and informed consent.
        </p>
        <div className="article-bottom">
          <Link className="btn alt" href="/call-girls.html">← Back to profiles</Link>
        </div>
      </section>
    </>
  );
}
