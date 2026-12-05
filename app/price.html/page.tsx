import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title: "Site information",
  description: "Learn what this demonstration directory provides and how website access works.",
  path: "/price.html",
});
export default function Page(){return <>
 <section className="page-hero"><div className="wrap"><div className="eyebrow">Site information</div><h1 className="page-title">Access & information</h1><p className="muted">A transparent overview of what this website currently provides.</p></div></section>
 <section className="page-content wrap"><div className="cards info-cards">
  <article className="tile"><div className="eyebrow">01 · Browse</div><h3>Directory pages</h3><p>Explore the sample category, location and profile layouts.</p></article>
  <article className="tile"><div className="eyebrow">02 · Read</div><h3>Editorial content</h3><p>Read informational articles and website updates as they are published.</p></article>
  <article className="tile"><div className="eyebrow">03 · Contact</div><h3>Site administration</h3><p>Find guidance for corrections, privacy questions and content concerns.</p></article>
 </div><div className="panel info-panel"><h2>No transactions are processed</h2><p className="muted">This demonstration website does not sell services, accept payments, arrange meetings, offer bookings or process subscriptions. No prices or availability are represented here.</p></div></section>
 </>}
