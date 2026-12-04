import { profiles } from "@/lib/data";
import ProfileGrid from "@/components/ProfileGrid";
export const metadata = {
  title: "All profiles",
  description: "Browse the sample profile directory.",
};
export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">DIRECTORY / PROFILES</div>
          <h1 className="page-title">Explore all profiles</h1>
          <p className="muted">
            Browse the sample profile directory and filter by name,
            neighbourhood or language.
          </p>
        </div>
      </section>
      <section className="page-content wrap">
        <ProfileGrid items={profiles} />
      </section>
    </>
  );
}
