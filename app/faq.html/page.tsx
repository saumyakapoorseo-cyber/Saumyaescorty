import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Frequently asked questions",
  description:
    "Answers about profile samples, directory browsing, privacy, image rights and website administration.",
  path: "/faq.html",
});

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">HELP & INFORMATION</div>
          <h1 className="page-title">Frequently asked questions</h1>
          <p className="muted">
            Clear answers about the directory, content and privacy.
          </p>
        </div>
      </section>
    </>
  );
}
