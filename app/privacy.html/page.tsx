import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title:"Privacy policy",
  description:"Read the privacy and content-removal guidance for this demonstration website.",
  path:"/privacy.html",
});
export default function Page(){return <><section className="page-hero"><div className="wrap"><div className="eyebrow">POLICIES</div><h1 className="page-title">Privacy policy</h1><p className="muted">A starter privacy notice for this demonstration website.</p></div></section><section className="page-content wrap article-content"><p className="muted">This template currently does not include accounts, analytics, advertising trackers, booking or payment processing. Before launch, the site operator must update this notice to accurately describe hosting logs, cookies, analytics, forms, third-party embeds, retention periods and user rights.</p><section><h2>Personal information</h2><p className="muted">Do not publish private contact details, precise residential addresses, identity documents or sensitive personal information. Collect only what is necessary and protect it appropriately.</p></section><section><h2>Corrections and removal</h2><p className="muted">Provide a monitored contact route for privacy questions and requests to correct or remove content. Verify requests securely and respond promptly.</p></section></section></>}
