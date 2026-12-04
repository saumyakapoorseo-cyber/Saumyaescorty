"use client";
import Link from "next/link";
import { useState } from "react";
const links = [
  ["Home", "/"],
  ["Profiles", "/call-girls.html"],
  ["Categories", "/Category.html"],
  ["Locations", "/location.html"],
  ["Gallery", "/gallery.html"],
  ["Videos", "/videos.html"],
  ["Info", "/price.html"],
  ["Blog", "/blog.html"],
  ["About", "/about.html"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap nav">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          {/* <span className="brand-mark">SK</span> */}
          <span>
            SAUMYA KAPOOR
          </span>
        </Link>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, url]) => (
            <Link key={url} href={url} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link
            href="/contact-us.html"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
