import React, { useState } from 'react';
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

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.376c-6.273 0-11.378 5.104-11.38 11.38 0 2.007.523 3.967 1.516 5.688l-1.61 5.882 6.018-1.579a11.328 11.328 0 005.45 1.389h.005c6.273 0 11.378-5.105 11.38-11.382a11.31 11.31 0 00-3.335-8.053 11.31 11.31 0 00-8.044-3.325" />
  </svg>
);

const ContactMailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L1 7" />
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
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const OFFICIAL_EMAIL = "ai_ds.aicolegion@ves.ac.in";
const MAP_LOCATION_URL = "https://www.google.com/maps/place/Vivekanand+Education+Society's+Institute+Of+Technology+(VESIT)/@19.0457292,72.8876728,17.25z/data=!4m6!3m5!1s0x3be7c8add9569a29:0xb7ad04bf9a389df7!8m2!3d19.0458788!4d72.8892847!16zL20vMDV6MXM0?entry=ttu&g_ep=EgoyMDI2MDkwMi4wIKXMDSoASAFQAw%3D%3D";
const INSTAGRAM_URL = "https://www.instagram.com/aicolegion_vesit/";
const LINKEDIN_URL = "https://www.linkedin.com/company/ai-colegion-vesit/posts/?feedView=all";
const GITHUB_URL = "https://github.com/AIColegion-VESIT";
const WHATSAPP_URL = "https://whatsapp.com/channel/0029Vafvo4sHgZWjw5TjsS3S";

const SOCIAL_LIST = [
  { key: 'email', title: 'Email', value: OFFICIAL_EMAIL, href: `mailto:${OFFICIAL_EMAIL}`, Icon: ContactMailIcon, isCopyable: true },
  { key: 'linkedin', title: 'LinkedIn', value: 'AI CoLegion VESIT', href: LINKEDIN_URL, Icon: LinkedInIcon },
  { key: 'instagram', title: 'Instagram', value: '@aicolegion_vesit', href: INSTAGRAM_URL, Icon: InstagramIcon },
  { key: 'github', title: 'GitHub', value: 'AIColegion-VESIT', href: GITHUB_URL, Icon: GitHubIcon },
  { key: 'whatsapp', title: 'WhatsApp Community', value: 'Join Official Community', href: WHATSAPP_URL, Icon: WhatsAppIcon },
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
            FIND US. REACH US.<br />
            <span className="cs-headline-accent">BE A PART.</span>
          </h1>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            2-COLUMN EQUAL-HEIGHT CARDS CONTAINER (LEFT SOCIALS, RIGHT MAP)
           ════════════════════════════════════════════════════════════════ */}
        <div className="cs-grid-container">

          {/* ── LEFT COLUMN: Socials Card (Replaced Form Box) ── */}
          <div className="cs-card cs-socials-card">
            <div className="cs-card-header">
              <h2 className="cs-card-title">Connect With Us</h2>
              <p className="cs-card-subtitle">Reach out directly or join our official community.</p>
            </div>

            <div className="cs-socials-list">
              {SOCIAL_LIST.map(({ key, title, value, href, Icon, isCopyable }) => (
                <div key={key} className="cs-social-row-item">
                  <div className="cs-social-row-icon">
                    <Icon />
                  </div>
                  <div className="cs-social-row-text">
                    <span className="cs-social-row-title">{title}</span>
                    <a
                      href={href}
                      target={href.startsWith('mailto:') ? '_self' : '_blank'}
                      rel="noopener noreferrer"
                      className="cs-social-row-link"
                    >
                      {value}
                    </a>
                  </div>

                  <div className="cs-social-row-actions">
                    {isCopyable && (
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, value, key)}
                        className="cs-action-btn"
                        title="Copy Email"
                      >
                        {copiedKey === key ? <CheckIcon /> : <CopyIcon />}
                      </button>
                    )}
                    <a
                      href={href}
                      target={href.startsWith('mailto:') ? '_self' : '_blank'}
                      rel="noopener noreferrer"
                      className="cs-action-btn"
                      title={`Open ${title}`}
                    >
                      <ExternalLinkIcon />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT COLUMN: Map Card ── */}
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
