"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

const banners = [
  { src: "/image/banners/pnd.jpg", alt: "Illustrative silhouette banner artwork" },
  { src: "/image/banners/Kiss banner.jpg", alt: "Red lips illustration pattern" },
  { src: "/image/banners/_3.jpg", alt: "Illustrative text banner artwork" },
  { src: "/image/banners/download.jpg", alt: "City-themed banner artwork" },
  { src: "/image/banners/download (1).jpg", alt: "Silhouette banner artwork" },
];

function bannerIndex(pathname: string) {
  let hash = 0;
  for (const character of pathname.toLowerCase()) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  return hash % banners.length;
}

export default function SiteBanner() {
  const pathname = usePathname() ?? "/";
  const banner = banners[bannerIndex(pathname)];

  return (
    <section className="site-banner" aria-label="Bengaluru city directory banner">
      <Image
        src={banner.src}
        alt={banner.alt}
        fill
        priority
        unoptimized
        sizes="100vw"
      />
      <div className="site-banner-shade" aria-hidden="true" />
      <div className="site-banner-content">
        <div>
          <span>THE CITY EDIT · BENGALURU</span>
          <h2>Escorts &amp; Call Girls</h2>
        </div>
      </div>
    </section>
  );
}
