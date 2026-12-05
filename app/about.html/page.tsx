import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Saumya Kapoor",
  description:
    "Learn about the Saumya Kapoor Bengaluru directory concept, editorial standards and responsible publishing principles.",
  path: "/about.html",
});
export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">ABOUT</div>
          <h1 className="page-title">
            A directory with clarity at its centre.
          </h1>
          <p className="muted">About the Saumya Kapoor website concept.</p>
          <p>Unhurried company, genuine presence, and complete discretion.
I’m Saumya Kapoor—an independent companion based in Bangalore and available for select travel. Whether we are sharing a quiet dinner, attending an evening event, or spending relaxed time behind closed doors, my focus is simple: creating an atmosphere where you can exhale, be yourself, and enjoy effortless connection.</p>
        </div>
      </section>
      <section className="page-content wrap article-content">
        <p className="article-lead">
          Saumya Kapoor connects discerning clients with vetted, independent companions for social engagements, travel, and private time. We focus on clear communication, punctuality, and a calm, low-friction booking process.
Every profile on our site represents consenting adults who set their own boundaries and schedules. Client discretion is non-negotiable—we minimize stored details and never share booking histories.
        </p>
        <ul>Our Standards
          <li><b>Verified & Authentic:</b> Every companion featured on our site is personally vetted, accurately represented, and in full control of their own boundaries and availability.</li>
          <li><b>Seamless Coordination:</b> From your initial inquiry to arrival, our concierge team handles scheduling with clarity, punctuality, and zero guesswork.</li>
          <li><b>Uncompromising Privacy:</b> We collect only what is necessary to confirm a safe, screened booking and maintain strict confidentiality for both clients and companions.
</li>
        </ul>
        <section>
          <h2>What you will find</h2>
          <p className="muted">
            The website includes category indexes, escorts profile pages,
            location guides, a gallery, video content of call girls, a blog
            and information pages. These sections demonstrate how a complete
            multi-page call girl site can be organized.
          </p>
        </section>
        <section>
          <h2>Responsible publishing</h2>
          <p className="muted">
            Any real-world launch must use original, accurate material and only
            publish personal information or media with appropriate rights and
            informed consent. Sample profiles in this project are fictional and
            must be replaced or removed before publication.
          </p>
        </section>
      </section>
    </>
  );
}
