import {MetadataRoute} from "next";
import {isProductionDeployment,siteUrl} from "@/lib/data";
export default function robots():MetadataRoute.Robots{return {rules:isProductionDeployment?{userAgent:"*",allow:"/"}:{userAgent:"*",disallow:"/"},sitemap:`${siteUrl}/sitemap.xml`};}
