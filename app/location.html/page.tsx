import Image from "next/image";import Link from "next/link";import {locations} from "@/lib/data";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title:"Bengaluru locations",
  description:"Browse Bengaluru location guides for central, northern, eastern, southern and western areas.",
  path:"/location.html",
});
export default function Page(){return <><section className="page-hero"><div className="wrap"><div className="eyebrow">BENGALURU / CITY GUIDE</div><h1 className="page-title">Explore by location</h1><p className="muted">A simple index of Bengaluru location pages.</p></div></section><section className="page-content wrap"><div className="location-cards">{locations.map((l,i)=><Link className="location-card" key={l.slug} href={`/location/${l.slug}.html`}><div className="location-card-image"><Image src={l.image} alt={`${l.title}, Bengaluru`} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div><div className="location-card-copy"><span>{String(i+1).padStart(2,'0')}</span><b>{l.title}</b><i>↗</i></div></Link>)}</div></section></>}

