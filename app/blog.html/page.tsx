import Link from "next/link";
import { blogposts } from "@/lib/data";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title: "Journal",
  description: "Guides and information about browsing this directory website.",
  path: "/blog.html",
});
export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Blog</div>
          <h1 className="page-title">Articles & updates</h1>
          <p className="muted">
            Informational guides about the website, directory structure and
            responsible publishing.
          </p>
        </div>
      </section>
      <section className="page-content wrap">
        <div className="cards">
          {blogposts.map((p, i) => (
            <Link className="tile" href={`/blog/${p.slug}.html`} key={p.slug}>
              <div className="eyebrow">ARTICLE · 0{i + 1}</div>
              <h3>{p.title}</h3>
              <p>
                Read an informational overview and publishing notes for this
                directory topic.
              </p>
              <span className="arrow">READ ARTICLE →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
