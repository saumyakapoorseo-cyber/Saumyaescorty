import Link from "next/link";
import { categories, profiles } from "@/lib/data";
import { notFound } from "next/navigation";
import ProfileGrid from "@/components/ProfileGrid";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export function generateStaticParams() {
  return categories.map((x) => ({ slug: `${x.slug}.html` }));
}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const item=categories.find((x)=>x.slug===slug.replace(/\.html$/,""));
  if(!item)return {title:"Category",robots:{index:false,follow:false}};
  return createPageMetadata({title:item.title,description:`Browse the ${item.title} category in the fictional Saumya Kapoor Bengaluru directory.`,path:`/Category/${item.slug}.html`});
}
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = categories.find((x) => x.slug === slug.replace(/\.html$/, ""));
  if (!item) notFound();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">
            <Link href="/Category.html">CATEGORIES</Link> / DIRECTORY
          </div>
          <h1 className="page-title">{item.title}</h1>
          <p className="muted">
            Explore this category in the Saumya Kapoor directory concept.
          </p>
        </div>
      </section>
      <section className="page-content wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">SAMPLE DIRECTORY</div>
            <h2>Browse profiles</h2>
          </div>
          <Link href="/Category.html" className="arrow">
            ALL CATEGORIES ↗
          </Link>
        </div>
        <ProfileGrid items={profiles.slice(0, 12)} />
        {/* <p className="notice">
          Fictional demonstration entries only. No services, availability or
          real people are represented.
        </p> */}
      </section>
    </>
  );
}
