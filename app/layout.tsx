import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import SiteBanner from "@/components/SiteBanner";
import Footer from "@/components/Footer";
import SiteContactActions from "@/components/ContactActions";
import SiteLocations from "@/components/SiteLocations";
import SiteFaq from "@/components/SiteFaq";
import {isProductionDeployment,siteName,siteUrl} from "@/lib/data";
export const metadata: Metadata = {metadataBase:new URL(siteUrl),title:{default:`${siteName} | Bengaluru Directory`,template:`%s | ${siteName}`},description:"Explore the Saumya Kapoor Bengaluru directory concept, including sample profiles, category indexes, neighbourhood guides and editorial resources.",applicationName:siteName,robots:{index:isProductionDeployment,follow:isProductionDeployment},openGraph:{type:"website",siteName,title:`${siteName} | Bengaluru Directory`,description:"A thoughtfully organized Bengaluru directory concept."}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><SiteBanner/><main>{children}</main><SiteLocations/><SiteFaq/><Footer/><SiteContactActions/></body></html>}
