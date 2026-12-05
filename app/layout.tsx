import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import SiteBanner from "@/components/SiteBanner";
import Footer from "@/components/Footer";
import SiteContactActions from "@/components/ContactActions";
import SiteLocations from "@/components/SiteLocations";
import SiteFaq, { faqs } from "@/components/SiteFaq";
import {isProductionDeployment,siteName,siteUrl} from "@/lib/data";
export const metadata: Metadata = {metadataBase:new URL(siteUrl),title:{default:`${siteName} | Bengaluru Directory`,template:`%s | ${siteName}`},description:"Explore the Saumya Kapoor Bengaluru directory concept, including sample profiles, category indexes, location guides and editorial resources.",applicationName:siteName,robots:{index:isProductionDeployment,follow:isProductionDeployment},openGraph:{type:"website",siteName,title:`${siteName} | Bengaluru Directory`,description:"A thoughtfully organized Bengaluru directory concept."}};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#151515",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  description:
    "A Bengaluru directory and editorial website concept with profile, category and location indexes.",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: siteName,
  inLanguage: "en-IN",
  publisher: { "@id": `${siteUrl}/#organization` },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-IN"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([organizationSchema,websiteSchema,faqSchema])}} /><Header/><SiteBanner/><main>{children}</main><SiteLocations/><SiteFaq/><Footer/><SiteContactActions/></body></html>}
