import {MetadataRoute} from "next";
import {isProductionDeployment,siteUrl} from "@/lib/data";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: isProductionDeployment
      ? { userAgent: "*", allow: "/", disallow: ["/api/", "/_next/"] }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
