import { useState } from 'react';
import './ContactSection.css';

// ── Inline SVGs for Social Icons & Actions ──────────────────────────────────
const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TwitterXIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.254 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const ContactMailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L1 7" />
  </svg>
);

const ContactPhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const ContactLocationIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const MAP_LOCATION_URL = "https://www.google.com/maps/place/Vivekanand+Education+Society's+Institute+Of+Technology+(VESIT)/@19.0457292,72.8876728,17.25z/data=!4m6!3m5!1s0x3be7c8add9569a29:0xb7ad04bf9a389df7!8m2!3d19.0458788!4d72.8892847!16zL20vMDV6MXM0?entry=ttu&g_ep=EgoyMDI2MDkwMi4wIKXMDSoASAFQAw%3D%3D";
const INSTAGRAM_URL = "https://www.instagram.com/aicolegion_vesit/";
const LINKEDIN_URL = "https://www.linkedin.com/company/ai-colegion-vesit/posts/?feedView=all";

const SOCIAL_ITEMS = [
  { key: 'linkedin', Icon: LinkedInIcon, label: 'LinkedIn', href: LINKEDIN_URL },
  { key: 'instagram', Icon: InstagramIcon, label: 'Instagram', href: INSTAGRAM_URL },
  { key: 'twitter', Icon: TwitterXIcon, label: 'X', href: 'https://twitter.com' },
  { key: 'youtube', Icon: YouTubeIcon, label: 'YouTube', href: 'https://youtube.com' },
];

const ContactSection = () => {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (e, text, key) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  return (
    <section className="cs-contact-section" aria-label="Contact Section">

      {/* ── Main Container Shell ── */}
      <div className="cs-contact-container">

        {/* ════════════════════════════════════════════════════════════════
            LEFT CONTENT PANEL
           ════════════════════════════════════════════════════════════════ */}
        <div className="cs-content-panel">
          <div className="cs-content-inner">

            {/* Eyebrow */}
            <div className="cs-eyebrow-group">
              <span className="cs-eyebrow-text">Contact Us</span>
              <span className="cs-eyebrow-line" aria-hidden="true" />
            </div>

            {/* Editorial Headline */}
            <h1 className="cs-headline">
              <span className="cs-headline-part">Find Us.</span>
              <span className="cs-headline-part">Reach Us.</span>
              <span className="cs-headline-accent">Be a Part.</span>
            </h1>

            {/* Description */}
            <p className="cs-description">
              Whether it’s a collaboration, a query, or a crazy idea — our doors are always open.
            </p>

            {/* Form Top Divider */}
            <div className="cs-form-divider" aria-hidden="true" />

            {/* ── Direct Contact Info Stack (With Dedicated Copy Buttons) ── */}
            <div className="cs-contact-info-stack">

              {/* Email Item Row */}
              <div className="cs-info-item-row">
                <a href="mailto:aicolegion@vesit.ves.ac.in" className="cs-info-item">
                  <div className="cs-info-icon-circle">
                    <ContactMailIcon />
                  </div>
                  <div className="cs-info-text-group">
                    <span className="cs-info-text">aicolegion@vesit.ves.ac.in</span>
                  </div>
                </a>
                <button
                  type="button"
                  className="cs-copy-btn"
                  onClick={(e) => handleCopy(e, 'aicolegion@vesit.ves.ac.in', 'email')}
                  aria-label="Copy email address to clipboard"
                  title="Copy email address"
                >
                  {copiedKey === 'email' ? (
                    <span className="cs-copied-badge"><CheckIcon /> Copied</span>
                  ) : (
                    <CopyIcon />
                  )}
                </button>
              </div>

              {/* LinkedIn Item Row */}
              <div className="cs-info-item-row">
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="cs-info-item">
                  <div className="cs-info-icon-circle">
                    <LinkedInIcon />
                  </div>
                  <div className="cs-info-text-group">
                    <span className="cs-info-text">AI CoLegion</span>
                  </div>
                </a>
              </div>

              {/* Phone Item Row */}
              <div className="cs-info-item-row">
                <a href="tel:+919876543210" className="cs-info-item">
                  <div className="cs-info-icon-circle">
                    <ContactPhoneIcon />
                  </div>
                  <div className="cs-info-text-group">
                    <span className="cs-info-text">+91 98765 43210</span>
                  </div>
                </a>
                <button
                  type="button"
                  className="cs-copy-btn"
                  onClick={(e) => handleCopy(e, '+919876543210', 'phone')}
                  aria-label="Copy phone number to clipboard"
                  title="Copy phone number"
                >
                  {copiedKey === 'phone' ? (
                    <span className="cs-copied-badge"><CheckIcon /> Copied</span>
                  ) : (
                    <CopyIcon />
                  )}
                </button>
              </div>

              {/* Location Item Row */}
              <div className="cs-info-item-row">
                <a href={MAP_LOCATION_URL} target="_blank" rel="noopener noreferrer" className="cs-info-item">
                  <div className="cs-info-icon-circle">
                    <ContactLocationIcon />
                  </div>
                  <div className="cs-info-text-group">
                    <span className="cs-info-text cs-info-address">
                      VESIT Campus, Chembur,<br />
                      Mumbai, India
                    </span>
                  </div>
                </a>
              </div>

            </div>

            {/* ── Stationary Editorial Social Links Row ── */}
            <div className="cs-socials-wrapper" aria-label="Social media links">
              <div className="cs-social-pills-row" role="list">
                {SOCIAL_ITEMS.map(({ key, Icon, label, href }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cs-social-pill"
                    role="listitem"
                  >
                    <span className="cs-social-pill-icon"><Icon /></span>
                    <span className="cs-social-pill-label">{label}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            RIGHT MAP PANEL with Floating "OPEN IN MAPS ↗" CTA
           ════════════════════════════════════════════════════════════════ */}
        <div className="cs-map-panel" aria-label="Campus map location">
          <a
            href={MAP_LOCATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cs-map-link-wrapper"
            aria-label="Open VESIT location in Google Maps"
          >
            <img
              src="/map.png"
              alt="VESIT Campus Map location in Chembur, Mumbai"
              className="cs-map-img"
            />
            <div className="cs-map-cta-btn">
              <span>OPEN IN MAPS</span>
              <ExternalLinkIcon />
            </div>
          </a>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
