import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title: "Videos",
  description: "Browse approved editorial video content and learn about the sample website media library.",
  path: "/videos.html",
});

const videos = [
  {
    src: "/image/Video/122180823aca07c2419fb552e0559b41.mp4",
    title: "Henna",
    description: "A beautiful escort dancing and enjoying her day.",
  },
  {
    src: "/image/Video/bbf517c49ff05b21f6e87110d35fefbf_720w.mp4",
    title: "Silver",
    description: "A confident escort sharing her experience.",
  },
  {
    src: "/image/Video/de7b1e7d801deed85a48876b75879456_720w.mp4",
    title: "Sony",
    description: "A talented aunty escort showcasing her juicy watermelon.",
  },
];

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Watch</div>
          <h1 className="page-title">Videos</h1>
          <p className="muted">An Escort and Call Service.</p>
        </div>
      </section>
      <section className="page-content wrap">
        <div className="cards">
          {videos.map((video, i) => (
            <article className="tile" key={video.src}>
              <video
                className="video-player"
                controls
                preload="metadata"
                playsInline
              >
                <source src={video.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="eyebrow">
                Escort {String(i + 1).padStart(2, "0")}
              </div>
              <h3>{video.title}</h3>
              <p className="muted">
                {video.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
