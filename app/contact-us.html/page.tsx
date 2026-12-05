import {contactEmail} from "@/lib/data";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: "Contact the website administrator about corrections, privacy concerns and site information.",
  path: "/contact-us.html",
});
export default function Page(){return <>
 <section className="page-hero"><div className="wrap"><div className="eyebrow">Get in touch</div><h1 className="page-title">Contact the site team</h1><p className="muted">For website questions, content corrections, privacy concerns and administrative enquiries.</p></div></section>
 <section className="page-content wrap"><div className="two-col"><div><h2>How can we help?</h2><p className="muted">For website questions, content corrections, privacy concerns or removal requests, contact the site administrator.</p>{contactEmail?<p><a className="btn" href={`mailto:${contactEmail}?subject=Website%20enquiry`}>Email the site team ↗</a></p>:<div className="notice">The site operator has not configured a contact address yet. Set <code>NEXT_PUBLIC_CONTACT_EMAIL</code> in the Vercel project settings to enable this contact link.</div>}<div className="notice">Do not send identity documents, payment details, intimate images or other sensitive personal information by email.</div></div><aside className="panel"><h3>When reporting a page</h3><ul className="content-list"><li>Include the page URL.</li><li>Explain the correction or removal requested.</li><li>Share only the minimum information needed to investigate.</li><li>For image or profile removal requests, provide enough detail to identify the content without sending additional sensitive material.</li></ul></aside></div></section>
 </>}
