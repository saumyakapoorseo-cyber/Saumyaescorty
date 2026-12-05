import Image from "next/image";
import {profileImages} from "@/lib/data";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title: "Gallery",
  description: "View the rights-cleared gallery index and learn about responsible image publishing.",
  path: "/gallery.html",
});
const items = profileImages.map((src,index)=>({src,title:`Sample image ${String(index+1).padStart(2,"0")}`}));
export default function Page(){return <>
 <section className="page-hero"><div className="wrap"><div className="eyebrow">Media library</div><h1 className="page-title">Gallery</h1><p className="muted">A considered space for approved, rights-cleared editorial media.</p></div></section>
 <section className="page-content wrap"><div className="gallery-grid">{items.map((x)=><article className="gallery-card" key={x.src}><div className="gallery-image"><Image src={x.src} alt={`${x.title}, sample directory image`} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"/></div><h3>{x.title}</h3><p className="muted">Sample directory image.</p></article>)}</div><div className="notice">Only publish images you own or are explicitly authorized to use. Obtain documented consent from every identifiable adult shown, and provide a clear removal process.</div></section>
 </>}
