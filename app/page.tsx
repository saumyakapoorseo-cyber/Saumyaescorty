import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { categories, locations, profiles } from "@/lib/data";
import CategoryCard from "@/components/CategoryCard";
import ProfileGrid from "@/components/ProfileGrid";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Bengaluru Escorts & Call Girls Directory",
    description:
      "Explore a Bengaluru escorts and call girls directory with category indexes, location guides, editorial resources and fictional profile examples.",
    path: "/",
  }),
};
const bengaluruOverview = [
  {
    title: "Bengaluru at a glance",
    text: "Bengaluru, also known as Bangalore, is the capital of Karnataka and a major city in southern India. It is often associated with technology and business, but its identity is broader: residential locations, education, arts, food, parks, markets and long-standing communities all shape the city. Bengaluru has grown across a wide urban area, and place names can describe anything from a single street corridor to a collection of residential blocks. A useful local guide therefore starts with clear area names, accurate addresses and links between related districts. This overview introduces the locations in this website as a browsing aid; it is not a definitive map, live travel guide or statement about every street. Use it as an orientation before checking current local information.",
  },
  {
    title: "Understanding Bengaluru locations",
    text: "Location boundaries in Bengaluru are often practical rather than sharply defined. Residents may use a nearby landmark, main road, block or well-known locality name to describe where they are. Different maps and local conversations can therefore use area labels in slightly different ways. A page called Banaswadi, Hebbal or Whitefield provides a useful starting point, but it does not replace a complete street address. In this guide, location names are used consistently so visitors can move between location pages and compare parts of the city. For a real appointment, commute or delivery, confirm the exact building and current route with a live map or the relevant local service. This distinction keeps a directory label helpful without suggesting that it marks an official boundary.",
  },
  {
    title: "Central Bengaluru locations",
    text: "MG Road, Brigade Road, Shivajinagar and Majestic are well-known central Bengaluru area names, each connected with a different mix of city activity. MG Road and Brigade Road are associated with central shopping, offices and dining, while Shivajinagar has busy commercial streets and Majestic is a major transport district. The areas sit close enough to appear together in many city searches, but they are not interchangeable destinations. Specific streets and buildings matter, especially when planning a walk or transfer between places. Use the individual pages in this directory to browse each name separately, then check current directions before travelling. Local access, opening times and road conditions can change, so this guide stays at location level rather than promising live information.",
  },
  {
    title: "North and north-west Bengaluru",
    text: "Hebbal, Yeshwantpur and Malleshwaram are useful reference names across the north and north-west of Bengaluru, while Banaswadi is commonly placed toward the north-east. Hebbal is associated with a major road junction and lake, Yeshwantpur with its railway station and commercial activity, and Malleshwaram with established residential streets and shopping areas. Banaswadi has its own mix of residential pockets and everyday local businesses. The differences between these areas show why a single citywide label is not enough for browsing. This website gives each area a separate location page to make navigation clearer. Treat these descriptions as general orientation, and use a precise destination address and current route information for real-world plans.",
  },
  {
    title: "Eastern Bengaluru and its growth corridors",
    text: "Indiranagar, KR Puram, Marathahalli and Whitefield are among the eastern Bengaluru names included in this location guide. They represent varied urban settings, from residential blocks and shopping streets to major employment and commercial areas. Their shared direction on a map does not mean they are close to one another; journeys can cover a substantial distance and pass through busy road corridors. A locality name can help narrow a search, while a street, phase, campus or nearby landmark makes the destination more precise. The directory links each area to its own page and shows how location-based browsing can work. Check live traffic, public transport and access details before travelling, as development and travel conditions can change.",
  },
  {
    title: "Southern and south-eastern locations",
    text: "Jayanagar, JP Nagar, BTM Layout, HSR Layout, Koramangala and Electronic City are among the southern and south-eastern area names that visitors can explore here. Their character varies: some have established residential blocks and markets, while others include offices, campuses, apartment communities and busy commercial streets. BTM, HSR and Koramangala are often searched together, but each has distinct sectors, roads and local destinations. Electronic City covers a broad area, so phase and building details are especially useful. The location pages let visitors move from a broad city view to an individual area. They do not provide real-time routes or verified listings; check exact addresses and up-to-date local information before making arrangements.",
  },
  {
    title: "Western and south-western Bengaluru",
    text: "Vijayanagar and RR Nagar add western and south-western coverage to this Bengaluru location index. Both names can refer to areas with residential layouts, local shopping and community destinations, and both are useful starting points for exploring this side of the city. The wider region includes multiple roads and pockets, so a locality name alone may not identify a precise destination. Checking a phase, street or landmark helps distinguish nearby places and plan a more direct route. In the directory, these pages sit alongside central, northern, eastern and southern locations, giving visitors a consistent way to browse the whole set. Descriptions are kept general; confirm current access and transport details with live local sources.",
  },
  {
    title: "How to use this Bengaluru location guide",
    text: "This website brings Bengaluru escorts pages together with a location index, category pages, search tools and editorial information. Start with the area that interests you, open its page and follow the links to related parts of the site. The profile search can filter the provided examples by name, area or language; categories show how a topic-based index could be organized; and the journal covers website navigation and responsible publishing. All profile names and details currently shown are fictional placeholders, not real or verified listings. The location descriptions are general orientation copy and are not live service, transport or safety information. Use the site to understand its structure, and verify any real-world information through appropriate local sources.",
  },
];
export default function Home() {
  return (
    <>
      <section className="hero home-hero">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <div className="eyebrow">
              <i /> BENGALURU · ESCORTS & CALL GIRLS DIRECTORY
            </div>
            <h1>
              Explore Bengaluru.
              <br />
              <em>One Call girl at a time.</em>
            </h1>
            <p>
              Use this Bengaluru directory to browse bangalore escorts and call girls,
              explore categories and navigate profile layouts.
              Start with an area or follow a category to find your way around the
              site.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/call-girls.html">
                Explore profiles <span>↗</span>
              </Link>
              <Link className="text-link" href="/location.html">
                Browse Locations →
              </Link>
            </div>
            <div className="hero-proof">
              <span>✦ Thoughtful discovery</span>
              <span>✦ Clear information</span>
              <span>✦ Privacy-conscious</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-art-main">
              <span className="art-kicker">THE CITY EDIT</span>
              <div className="art-monogram">
                S<span>K</span>
              </div>
              <div className="art-bottom">
                <span>BENGALURU</span>
                <span>13° 02' N · 77° 35' E</span>
              </div>
            </div>
            <div className="floating-note">
              <b>Explore Bengaluru</b>
              <span>Escorts, stories & more</span>
            </div>
          </div>
        </div>
      </section>
      <section className="stats-strip">
        <div className="wrap stats-row">
          <div>
            <strong>{profiles.length}</strong>
            <span>Profiles</span>
          </div>
          <div>
            <strong>{locations.length}</strong>
            <span>Locations</span>
          </div>
          <div>
            <strong>{categories.length}</strong>
            <span>Browse categories</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>Website access</span>
          </div>
        </div>
      </section>
      <section className="section home-intro">
        <div className="wrap location-feature">
          <div>
            <div className="eyebrow">A BENGALURU Escort GUIDE</div>
            <h2>A location-first directory</h2>
          </div>
          <div className="home-intro-copy">
            <p className="muted">
              This Bengaluru call girl directory brings location pages, category
              indexes, sample profile layouts and editorial resources together
              in one place. Browse areas such as Indiranagar, Koramangala,
              Whitefield and Jayanagar, or open the locations index to explore
              all listed locations.
            </p>
            <p className="muted">
              Profile examples show how visitors can search by name, area or
              language. Names, contact details and other profile information are
              fictional placeholders, not real or verified listings.
            </p>
            <div className="home-intro-links">
              <Link href="/location.html">
                Explore Bengaluru locations <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/about.html">
                About this directory <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">START HERE</div>
              <h2>How to browse this Bengaluru guide</h2>
              <p className="muted">
                Choose a route that matches what you want to explore.
              </p>
            </div>
          </div>
          <div className="cards home-guide-cards">
            <article className="tile">
              <div className="eyebrow">01 · SEARCH</div>
              <h3>Find profile examples</h3>
              <p>
                Use the directory search to filter sample entries by name,
                location or language, then sort the results to scan the
                layout.
              </p>
              <Link className="profile-link" href="/call-girls.html">
                Browse profile examples ↗
              </Link>
            </article>
            <article className="tile">
              <div className="eyebrow">02 · LOCATIONS</div>
              <h3>Explore location pages</h3>
              <p>
                Open the Bengaluru location index to browse the location
                names included in this site and view their connected directory
                pages.
              </p>
              <Link className="profile-link" href="/location.html">
                View all locations ↗
              </Link>
            </article>
            <article className="tile">
              <div className="eyebrow">03 · INFORMATION</div>
              <h3>Read guides and site details</h3>
              <p>
                Visit the Blog and information pages for notes about
                navigating the website, privacy and responsible publishing.
              </p>
              <Link className="profile-link" href="/blog.html">
                Read the Blog ↗
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">FEATURED DIRECTORY</div>
              <h2>Browse sample profiles</h2>
              <p className="muted">
                Explore the profile page design and use filters to navigate
                sample entries.
              </p>
            </div>
            <Link href="/call-girls.html" className="arrow">
              VIEW ALL PROFILES ↗
            </Link>
          </div>
          <ProfileGrid items={profiles.slice(0, 9)} />
          {/* <p className="notice">
            Demonstration only: all profile names, ages and details are
            fictional placeholders, not real or verified listings.
          </p> */}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">DISCOVER</div>
              <h2>Explore the directory</h2>
              <p className="muted">
                Find your way around with a simple, organized directory.
              </p>
            </div>
            <Link href="/Category.html" className="arrow">
              ALL CATEGORIES ↗
            </Link>
          </div>
          <div className="category-grid">
            {categories.slice(0, 6).map((category, index) => (
              <CategoryCard
                key={category.slug}
                category={category}
                index={index}
                description={`Browse the ${category.title.toLowerCase()} section.`}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap location-feature">
          <div>
            <div className="eyebrow">AROUND THE CITY</div>
            <h2>
              Explore Bengaluru
              <br />
              by location.
            </h2>
            <p className="muted">
              The location index includes areas such as Indiranagar,
              Koramangala, HSR Layout, BTM Layout, Whitefield and Electronic
              City. Open a location page to see how location-based
              navigation connects with the directory.
            </p>
            <Link href="/location.html" className="btn">
              View all locations ↗
            </Link>
          </div>
          <div className="location-pills">
            {locations.slice(0, 12).map((l, i) => (
              <Link href={`/location/${l.slug}.html`} key={l.slug}>
                <span>0{i + 1}</span>
                {l.title}
                <b>↗</b>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="editorial-band">
        <div className="wrap editorial-inner">
          <div className="eyebrow">THE SAUMYA BLOGS</div>
          <h2>
            Good information
            <br />
            <em>makes a difference.</em>
          </h2>
          <p>
            Read practical notes about the directory, responsible publishing,
            privacy and getting around the site.
          </p>
          <Link href="/blog.html" className="btn light-btn">
            Read the journal ↗
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="wrap trust-grid">
          <div>
            <div className="eyebrow">OUR APPROACH</div>
            <h2>A clearer, more secure and trusted GFE experience.</h2>
          </div>
          <div className="trust-item">
            <span>01</span>
            <h3>Clarity first</h3>
            <p>
              Simple navigation and consistent page layouts make information
              easier to find.
            </p>
          </div>
          <div className="trust-item">
            <span>02</span>
            <h3>Privacy matters</h3>
            <p>
              Only publish content with appropriate rights, consent and careful
              review.
            </p>
          </div>
          <div className="trust-item">
            <span>03</span>
            <h3>Useful structure</h3>
            <p>
              Profiles, categories, locations and articles are connected through
              clear routes.
            </p>
          </div>
        </div>
      </section>
      <section
        className="section bengaluru-overview"
        aria-labelledby="bengaluru-overview-title"
      >
        <div className="wrap">
          <div className="bengaluru-overview-heading">
            <div className="eyebrow">BENGALURU LOCATION GUIDE</div>
            <h2 id="bengaluru-overview-title">
              A guide to Bengaluru and its locations
            </h2>
            <p className="muted">
              An overview of the city areas represented in this directory. Use
              these descriptions as a starting point, and check current local
              information when planning a visit.
            </p>
          </div>
          <div className="city-guide-lead">
            <figure className="city-guide-image">
              <Image
                src="/image/locations/mg-road.jpg"
                alt="Street market scene in Bengaluru"
                fill
                sizes="(max-width: 760px) 100vw, 40vw"
              />
            </figure>
            <div className="city-guide-intro">
              <h3>Bengaluru, area by area</h3>
              <p className="muted">
                Bengaluru is a large, varied city, and its location names
                are useful for understanding how different parts of the urban
                area fit together. This guide introduces central, northern,
                eastern, southern and western locations, then explains how to
                use the site's location pages. It is general orientation copy,
                not a live map or travel service. Profile details elsewhere on
                this website are fictional placeholders.
              </p>
              <Link className="text-link" href="/location.html">
                Browse the full location index →
              </Link>
            </div>
          </div>
          <div className="city-guide-grid">
            {bengaluruOverview.map((section) => (
              <article key={section.title}>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
