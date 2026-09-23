// src/components/ContactSection.jsx
// Premium Editorial Contact Section — Focused on Social & Map Presence

import './ContactSection.css';

// ── Inline SVGs for Social Icons & Actions ──────────────────────────────────
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const ContactLocationIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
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
const GITHUB_URL = "https://github.com/AIColegion-VESIT";

const SOCIAL_ITEMS = [
  { key: 'instagram', Icon: InstagramIcon, label: 'Instagram', href: INSTAGRAM_URL },
  { key: 'linkedin', Icon: LinkedInIcon, label: 'LinkedIn', href: LINKEDIN_URL },
  { key: 'github', Icon: GitHubIcon, label: 'GitHub', href: GITHUB_URL },
];

const ContactSection = () => {
  return (
    <section className="cs-contact-section" aria-label="Contact Section">
      <div className="cs-contact-wrapper">

        {/* ════════════════════════════════════════════════════════════════
            TOP CENTERED HEADER BLOCK
           ════════════════════════════════════════════════════════════════ */}
        <div className="cs-header-block">
          <div className="cs-eyebrow-group">
            <span className="cs-eyebrow-line" aria-hidden="true" />
            <span className="cs-eyebrow-text">Contact Us</span>
            <span className="cs-eyebrow-line" aria-hidden="true" />
          </div>
          <h1 className="cs-headline">
            Find Us. Reach Us. <span className="cs-headline-accent">Be a Part.</span>
          </h1>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            2-COLUMN EQUAL-HEIGHT CARDS CONTAINER (LEFT CONNECT, RIGHT MAP)
           ════════════════════════════════════════════════════════════════ */}
        <div className="cs-grid-container">

          {/* ── LEFT COLUMN: Social Presence Card (Replaces Form Window) ── */}
          <div className="cs-card cs-connect-card">
            <div className="cs-card-header">
              <div className="cs-card-eyebrow">
                <span className="cs-card-eyebrow-dash">—</span>
                <span className="cs-card-eyebrow-text">GET IN TOUCH</span>
              </div>
              <h2 className="cs-card-title">
                Let’s <span className="cs-card-title-accent">Connect.</span>
              </h2>
              <p className="cs-card-subtitle">
                Follow us on our social platforms for the latest updates, events and opportunities. We’d love to have you with us.
              </p>
            </div>

            {/* Social Links Row */}
            <div className="cs-social-circles-row">
              {SOCIAL_ITEMS.map(({ key, Icon, label, href }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-social-circle-item"
                >
                  <div className="cs-social-circle-icon">
                    <Icon />
                  </div>
                  <span className="cs-social-circle-label">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT COLUMN: Map Card (Same Height & Levels) ── */}
          <div className="cs-card cs-map-card">
            <a
              href={MAP_LOCATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cs-map-link-wrapper"
              aria-label="Open VESIT location in Google Maps"
            >
              <img
                src="/dark-map.jpg"
                alt="VESIT Campus Map location in Chembur, Mumbai"
                className="cs-map-img"
              />

              <div className="cs-map-overlay-badge">
                <div className="cs-map-location-info">
                  <div className="cs-map-icon-box"><ContactLocationIcon /></div>
                  <div className="cs-map-location-text">
                    <span className="cs-map-venue-title">VESIT Campus</span>
                    <span className="cs-map-venue-sub">Chembur, Mumbai, India</span>
                  </div>
                </div>

                <div className="cs-map-cta-btn">
                  <span>OPEN IN MAPS</span>
                  <ExternalLinkIcon />
                </div>
              </div>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
