// src/components/Footer.jsx
// AI CoLegion — Premium Editorial Footer strictly matching reference design image
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from 'react-router-dom';
import './Footer.css';

const OFFICIAL_EMAIL = "ai_ds.aicolegion@ves.ac.in";
const MAP_LOCATION_URL = "https://www.google.com/maps/place/Vivekanand+Education+Society's+Institute+Of+Technology+(VESIT)/@19.0457292,72.8876728,17.25z/data=!4m6!3m5!1s0x3be7c8add9569a29:0xb7ad04bf9a389df7!8m2!3d19.0458788!4d72.8892847!16zL20vMDV6MXM0?entry=ttu&g_ep=EgoyMDI2MDkwMi4wIKXMDSoASAFQAw%3D%3D";
const INSTAGRAM_URL = "https://www.instagram.com/aicolegion_vesit/";
const LINKEDIN_URL = "https://www.linkedin.com/company/ai-colegion-vesit/posts/?feedView=all";
const GITHUB_URL = "https://github.com/AIColegion-VESIT";
const WHATSAPP_URL = "https://chat.whatsapp.com/Kg3FfNCpHERCwO0PfzbUYF";

// ── Inline SVGs ──────────────────────────────────────────────────────────────
const ContactMailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L1 7" />
  </svg>
);

const ContactLocationIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m0-18.376c-6.273 0-11.378 5.104-11.38 11.38 0 2.007.523 3.967 1.516 5.688l-1.61 5.882 6.018-1.579a11.328 11.328 0 005.45 1.389h.005c6.273 0 11.378-5.105 11.38-11.382a11.31 11.31 0 00-3.335-8.053 11.31 11.31 0 00-8.044-3.325" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="ft-footer" role="contentinfo" aria-label="Site Footer">

      {/* Earth Curve Background Glow Accent (Bottom Right) */}
      <div className="ft-earth-glow" aria-hidden="true" />
      <div className="ft-earth-line" aria-hidden="true" />

      {/* Main Inner Container */}
      <div className="ft-container">
        <div className="ft-grid">

          {/* ════════════════════════════════════════════════════════════════
              COLUMN 1: BRAND & TAGLINE
             ════════════════════════════════════════════════════════════════ */}
          <div className="ft-col ft-col-divider">
            <Link to="/" className="ft-brand-header">
              <img src="/logo.png" alt="AI CoLegion Logo" className="ft-brand-logo" width="256" height="256" />
              <div className="ft-brand-name-wrap">
                <span className="ft-brand-name">CoLegion</span>
                <span className="ft-brand-underline" aria-hidden="true" />
              </div>
            </Link>

            <div className="ft-tagline">
              <span>BEYOND CURIOSITY.</span>
              <span>TOWARDS IMPACT.</span>
            </div>

            <p className="ft-subtext">
              The Tech Council of the Artificial Intelligence &amp; Data Science department, VESIT.
            </p>
          </div>

          {/* ════════════════════════════════════════════════════════════════
              COLUMN 2: EXPLORE
             ════════════════════════════════════════════════════════════════ */}
          <div className="ft-col ft-col-divider">
            <h3 className="ft-heading">EXPLORE</h3>
            <div className="ft-heading-line" aria-hidden="true" />
            <ul className="ft-link-list">
              <li><Link to="/" className="ft-link">Home</Link></li>
              <li><Link to="/about" className="ft-link">About</Link></li>
              <li><Link to="/events" className="ft-link">Events</Link></li>
              <li><Link to="/council" className="ft-link">Council</Link></li>
              <li><Link to="/contact" className="ft-link">Contact</Link></li>
            </ul>
          </div>

          {/* ════════════════════════════════════════════════════════════════
              COLUMN 3: INITIATIVES
             ════════════════════════════════════════════════════════════════ */}
          <div className="ft-col ft-col-divider">
            <h3 className="ft-heading">INITIATIVES</h3>
            <div className="ft-heading-line" aria-hidden="true" />
            <ul className="ft-link-list">
              <li className="ft-static-item">Learn</li>
              <li className="ft-static-item">Build</li>
              <li className="ft-static-item">Collaborate</li>
              <li className="ft-static-item">Innovate</li>
              <li className="ft-static-item">Make an Impact</li>
            </ul>
          </div>

          {/* ════════════════════════════════════════════════════════════════
              COLUMN 4: GET IN TOUCH
             ════════════════════════════════════════════════════════════════ */}
          <div className="ft-col ft-col-last">
            <h3 className="ft-heading">GET IN TOUCH</h3>
            <div className="ft-heading-line" aria-hidden="true" />

            <div className="ft-contact-stack">
              <a href={`mailto:${OFFICIAL_EMAIL}`} className="ft-contact-item">
                <div className="ft-icon-circle">
                  <ContactMailIcon />
                </div>
                <span>{OFFICIAL_EMAIL}</span>
              </a>

              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="ft-contact-item">
                <div className="ft-icon-circle">
                  <WhatsAppIcon />
                </div>
                <span>WhatsApp Community</span>
              </a>

              <a href={MAP_LOCATION_URL} target="_blank" rel="noopener noreferrer" className="ft-contact-item">
                <div className="ft-icon-circle">
                  <ContactLocationIcon />
                </div>
                <span>VESIT Campus, Chembur, Mumbai, India</span>
              </a>
            </div>

            {/* Social Icons Row */}
            <div className="ft-social-row" aria-label="Social links">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="ft-social-icon" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="ft-social-icon" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="ft-social-icon" aria-label="GitHub">
                <GitHubIcon />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="ft-social-icon" aria-label="WhatsApp Community">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

        </div>

        {/* ════════════════════════════════════════════════════════════════
            BOTTOM COPYRIGHT BAR
           ════════════════════════════════════════════════════════════════ */}
        <div className="ft-bottom-bar">
          <p className="ft-copyright">
            &copy; 2025 AI CoLegion. All rights reserved.
          </p>
          <div className="ft-legal-links">
            <a href="#" className="ft-legal-link">Privacy Policy</a>
            <span className="ft-legal-divider">|</span>
            <a href="#" className="ft-legal-link">Terms of Use</a>
            <span className="ft-legal-divider">|</span>
            <span className="ft-legal-link">Built with purpose.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
