import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title:"Terms of use",
  description:"Review the terms, demonstration-content notice and acceptable use guidance.",
  path:"/terms.html",
});
export default function Page(){return <><section className="page-hero"><div className="wrap"><div className="eyebrow">POLICIES</div><h1 className="page-title">Terms of use</h1><p className="muted">Basic terms for this demonstration website.</p></div></section><section className="page-content wrap article-content"><section><h2>Demonstration content</h2><p className="muted">All profiles and related details currently included in this project are fictional sample data. They are not real people, verified listings, endorsements or offers.</p></section><section><h2>Permitted use</h2><p className="muted">Do not misuse the website, attempt unauthorized access, submit unlawful content or copy images and personal information without permission.</p></section><section><h2>Before production</h2><p className="muted">The site operator should obtain legal review and publish terms that accurately reflect the actual website, its jurisdiction, content and functionality.</p></section></section></>}
