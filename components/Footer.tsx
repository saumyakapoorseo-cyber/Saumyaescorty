import Link from "next/link";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">Saumya Kapoor</div>
            <p>
              Bangalore Escorts and call Girls.
              Book on a call or WhatsApp.
            </p>
            <p>
              This website is for only above 18 years of age.
            </p>
          </div>
          <div>
            <b>Explore</b>
            <Link href="/call-girls.html">Profiles</Link>
            <Link href="/Category.html">Categories</Link>
            <Link href="/location.html">Locations</Link>
            <Link href="/gallery.html">Gallery</Link>
            <Link href="/videos.html">Videos</Link>
          </div>
          <div>
            <b>Information</b>
            <Link href="/about.html">About</Link>
            <Link href="/blog.html">Journal</Link>
            <Link href="/faq.html">FAQ</Link>
            <Link href="/price.html">Site information</Link>
            <Link href="/contact-us.html">Contact</Link>
          </div>
          <div>
            <b>Policies</b>
            <Link href="/privacy.html">Privacy</Link>
            <Link href="/terms.html">Terms</Link>
          </div>
        </div>
        <div className="copyright">
          <p>Saumya Kapoor
          © {new Date().getFullYear()} Copyright. All rights reserved.</p>
          <p><a href="https://mydigitalcrown.in/search-engine-optimisation">SEO MyDigital Crown</a></p>
          <p>Privacy Policy · Terms of Service</p>
        </div>
        </div>
    </footer>
  );
}
