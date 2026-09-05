// src/components/ContactSection.jsx
// AI CoLegion — Premium Editorial Contact Section with Diagonal Map Split
// Recreates reference composition, typography, split layout, map treatment, and champagne accents.
// ─────────────────────────────────────────────────────────────────────────────

import './ContactSection.css';

// ── Inline SVGs for Social Icons ──────────────────────────────────────────────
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

// Pin SVG for map marker
const MapPinIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

// Handwritten Underline Swoosh SVG
const ScriptSwoosh = () => (
  <svg className="cs-see-you-swoosh" viewBox="0 0 140 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 14C32 4 84 2 137 13M15 15C48 8 92 6 128 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

// Direct Contact Info SVGs (Matching reference design)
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

const MAP_LOCATION_URL = "https://www.google.com/maps/place/Vivekanand+Education+Society's+Institute+Of+Technology+(VESIT)/@19.0457292,72.8876728,17.25z/data=!4m6!3m5!1s0x3be7c8add9569a29:0xb7ad04bf9a389df7!8m2!3d19.0458788!4d72.8892847!16zL20vMDV6MXM0?entry=ttu&g_ep=EgoyMDI2MDkwMi4wIKXMDSoASAFQAw%3D%3D";
const INSTAGRAM_URL = "https://www.instagram.com/aicolegion_vesit/";
const LINKEDIN_URL = "https://www.linkedin.com/company/ai-colegion-vesit/posts/?feedView=all";

const SOCIAL_ITEMS = [
  { key: 'linkedin', Icon: LinkedInIcon, label: 'LinkedIn', href: LINKEDIN_URL },
  { key: 'instagram', Icon: InstagramIcon, label: 'Instagram', href: INSTAGRAM_URL },
  { key: 'twitter', Icon: TwitterXIcon, label: 'X (Twitter)', href: 'https://twitter.com' },
  { key: 'youtube', Icon: YouTubeIcon, label: 'YouTube', href: 'https://youtube.com' },
];

const ContactSection = () => {
  // Duplicate items 4x for seamless infinite marquee loop
  const marqueeList = [...SOCIAL_ITEMS, ...SOCIAL_ITEMS, ...SOCIAL_ITEMS, ...SOCIAL_ITEMS];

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

            {/* ── Direct Contact Info Stack (Replaces Form) ── */}
            <div className="cs-contact-info-stack">
              <a href="mailto:aicolegion@vesit.ves.ac.in" className="cs-info-item">
                <div className="cs-info-icon-circle">
                  <ContactMailIcon />
                </div>
                <div className="cs-info-text-group">
                  <span className="cs-info-text">aicolegion@vesit.ves.ac.in</span>
                </div>
              </a>

              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="cs-info-item">
                <div className="cs-info-icon-circle">
                  <LinkedInIcon />
                </div>
                <div className="cs-info-text-group">
                  <span className="cs-info-text">AI CoLegion</span>
                </div>
              </a>

              <a href="tel:+919876543210" className="cs-info-item">
                <div className="cs-info-icon-circle">
                  <ContactPhoneIcon />
                </div>
                <div className="cs-info-text-group">
                  <span className="cs-info-text">+91 98765 43210</span>
                </div>
              </a>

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

            {/* ── Infinite Moving Socials Marquee Ticker ── */}
            <div className="cs-socials-wrapper" aria-label="Social media links">
              <div className="cs-socials-marquee-container">
                <div className="cs-socials-track" role="list">
                  {marqueeList.map(({ key, Icon, label, href }, idx) => (
                    <a
                      key={`${key}-${idx}`}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cs-social-circle"
                      aria-label={label}
                      role="listitem"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </div>
            </div>

          </div>


        </div>

        {/* ════════════════════════════════════════════════════════════════
            RIGHT MAP PANEL (map.png)
           ════════════════════════════════════════════════════════════════ */}
        <div className="cs-map-panel" aria-label="Campus map location">
          <a href={MAP_LOCATION_URL} target="_blank" rel="noopener noreferrer" title="Open VESIT in Google Maps">
            <img
              src="/map.png"
              alt="VESIT Campus Map"
              className="cs-map-img"
            />
          </a>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
