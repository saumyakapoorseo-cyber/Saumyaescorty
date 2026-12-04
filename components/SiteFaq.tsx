const faqs = [
  {
    question: "What is the Saumya Kapoor website?",
    answer:
      "It is a directory-style website concept with profile, category, neighbourhood, gallery and editorial pages. The sample entries demonstrate the site's layout and navigation.",
  },
  {
    question: "Are the profile details verified?",
    answer:
      "No. The supplied profile names and details are demonstration content. They should not be treated as real people, verified listings, endorsements or current information.",
  },
  {
    question: "How do I browse the directory?",
    answer:
      "Use the main navigation to open Profiles, Categories or Locations. Each index links to its relevant detail pages, and the site header provides a route back to the homepage.",
  },
  {
    question: "Can I use the photographs shown on this website?",
    answer:
      "Only use photographs that you own or are licensed to publish. If a person is identifiable, obtain their informed permission and keep a record of the rights and consent before publishing.",
  },
  {
    question: "How can I request a correction or removal?",
    answer:
      "Visit the Contact page and email the site administrator once a contact address has been configured. Include the page URL and a concise description of the requested correction or removal.",
  },
  {
    question: "Does the website offer bookings or payments?",
    answer:
      "No. This project is currently an informational demonstration. It does not provide booking, payment, subscription, messaging or introduction functionality.",
  },
  {
    question: "How are neighbourhood pages organized?",
    answer:
      "The Locations index groups demonstration pages by neighbourhood. Open a neighbourhood card to see its location page and any sample entries associated with it.",
  },
  {
    question: "What are category pages for?",
    answer:
      "Category pages organize the directory into browsable topic areas. The current categories and their entries are sample website content and should be reviewed before a public launch.",
  },
  {
    question: "How do I report a privacy concern?",
    answer:
      "Use the Contact page to reach the site administrator. Share only the page address and the minimum information needed to identify the concern; do not email identity documents or other sensitive material.",
  },
  {
    question: "Can I submit a profile or image?",
    answer:
      "The current website has no public submission or upload workflow. Any future submissions should be reviewed by the site operator, with documented ownership, adult status where relevant, and informed consent before publication.",
  },
  {
    question: "Why might an image not appear?",
    answer:
      "Check that the image file is inside the project's public folder and that its path and filename match the value used by the page. Filenames are case-sensitive on many hosting systems.",
  },
  {
    question: "Who can I contact about the website?",
    answer:
      "Use the Contact page for website administration, content corrections and privacy questions. The site operator must configure a monitored contact email before deployment.",
  },
];

function FaqItem({
  item,
  index,
}: {
  item: (typeof faqs)[number];
  index: number;
}) {
  return (
    <details className="site-faq-item">
      <summary>
        <span className="site-faq-number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="site-faq-question">{item.question}</span>
        <span className="site-faq-plus" aria-hidden="true">
          +
        </span>
      </summary>
      <p>{item.answer}</p>
    </details>
  );
}

export default function SiteFaq() {
  return (
    <section className="site-faq-section" aria-labelledby="site-faq-title">
      <div className="wrap">
        <div className="site-faq-heading">
          <div>
            <div className="eyebrow">HELP & INFORMATION</div>
            <h2 id="site-faq-title">
              Frequently asked questions<span>.</span>
            </h2>
            <p>
              Quick answers about browsing, content, images and website
              policies.
            </p>
          </div>
        </div>
        <div className="site-faq-columns">
          <div className="site-faq-column">
            {faqs.slice(0, 6).map((item, index) => (
              <FaqItem key={item.question} item={item} index={index} />
            ))}
          </div>
          <div className="site-faq-column">
            {faqs.slice(6, 12).map((item, index) => (
              <FaqItem key={item.question} item={item} index={index + 6} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
