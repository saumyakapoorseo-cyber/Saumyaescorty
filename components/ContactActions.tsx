"use client";

type ContactActionsProps = {
  phone: string;
  whatsapp: string;
  name?: string;
  demo?: boolean;
  floating?: boolean;
  showDemoNote?: boolean;
};

function digitsOnly(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 ? digits : "";
}

export function ContactActions({
  phone,
  whatsapp,
  name,
  demo = false,
  floating = false,
  showDemoNote = true,
}: ContactActionsProps) {
  const phoneDigits = digitsOnly(phone);
  const whatsappDigits = digitsOnly(whatsapp);
  const message = encodeURIComponent(
    name ? `Hi, I'm enquiring about ${name}'s profile.` : "Hi, I'm enquiring about the website.",
  );
  const labelSuffix = demo ? " (demo)" : "";

  return (
    <div className={`contact-actions${floating ? " contact-actions-floating" : ""}`}>
      {whatsappDigits && (
        <a
          className="contact-button contact-button-whatsapp"
          href={`https://wa.me/${whatsappDigits}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp${name ? ` ${name}` : " the site"}${labelSuffix}`}
        >
          WhatsApp
        </a>
      )}
      {phoneDigits && (
        <a
          className="contact-button contact-button-call"
          href={`tel:+${phoneDigits}`}
          aria-label={`Call${name ? ` ${name}` : " the site"}${labelSuffix}`}
        >
          Call
        </a>
      )}
    </div>
  );
}

export default function SiteContactActions() {
  const sitePhone = process.env.NEXT_PUBLIC_SITE_PHONE?.trim();
  const phone = sitePhone || "+1-202-555-0100";
  return (
    <ContactActions
      phone={phone}
      whatsapp={phone}
      demo={!sitePhone}
      floating
    />
  );
}
