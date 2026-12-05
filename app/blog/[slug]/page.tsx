import Link from "next/link";
import {blogposts} from "@/lib/data";
import {notFound} from "next/navigation";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
const articles: Record<string,{intro:string,sections:{heading:string,body:string}[]}> = {
 "browsing-the-directory": {intro:"An overview of how to navigate a location-led directory website and understand the information presented on its pages.",sections:[
  {heading:"Start with the directory",body:"Use the category and location indexes to understand how the sample website is organized. Each page is designed to provide a clear route back to the main directory."},
  {heading:"Understand sample content",body:"All supplied names and profile details are fictional placeholders. They are included to demonstrate page layouts and must not be represented as real people or verified listings."},
  {heading:"Browse responsibly",body:"Respect privacy, consent and applicable law. Do not copy personal details or images without permission."}]},
 "location-guide": {intro:"This article page demonstrates a local information layout. It does not advertise, arrange or facilitate services.",sections:[
  {heading:"Location information",body:"The location index groups sample pages by location so visitors can explore the site's structure."},
  {heading:"No service arrangements",body:"This website template has no booking, payment, messaging or introduction functionality. No availability or service claims are made."},
  {heading:"Accuracy matters",body:"Before publishing any location-specific information, verify it and remove claims that cannot be substantiated."}]},
 "responsible-publishing": {intro:"A sample editorial update explaining the purpose and boundaries of this directory website.",sections:[
  {heading:"A directory-first experience",body:"The site brings category pages, location indexes, profile previews and editorial information into one consistent navigation system."},
  {heading:"Editorial standards",body:"Published material should be original, accurate, respectful and reviewed before release. Avoid misleading claims and unauthorized personal content."},
  {heading:"Privacy and corrections",body:"Provide a monitored way for people to raise privacy concerns and request correction or removal of content."}]}
};
export function generateStaticParams(){return blogposts.map(x=>({slug:`${x.slug}.html`}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const clean=slug.replace(/\.html$/,"");const p=blogposts.find(x=>x.slug===clean);if(!p)return {title:"Article",robots:{index:false,follow:false}};return createPageMetadata({title:p.title,description:"Read a clear, responsible guide from the Saumya Kapoor Bengaluru directory journal.",path:`/blog/${p.slug}.html`});}
export default async function BlogPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const clean=slug.replace(/\.html$/,"");const p=blogposts.find(x=>x.slug===clean);if(!p)notFound();const article=articles[clean];if(!article)notFound();return <>
 <section className="page-hero"><div className="wrap"><div className="eyebrow">Journal · Bengaluru</div><h1 className="page-title">{p.title}</h1><p className="muted">Informational article · 4 minute read</p></div></section>
 <article className="page-content wrap article-content"><p className="article-lead">{article.intro}</p>{article.sections.map((s,i)=><section key={s.heading}><div className="eyebrow">0{i+1} / ARTICLE</div><h2>{s.heading}</h2><p className="muted">{s.body}</p></section>)}<div className="article-bottom"><Link className="btn alt" href="/blog.html">← All articles</Link></div></article>
 </>}
