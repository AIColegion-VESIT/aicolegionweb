// src/components/Footer.jsx
// AI CoLegion — Premium Editorial Footer strictly matching reference design image
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from 'react-router-dom';
import './Footer.css';

const MAP_LOCATION_URL = "https://www.google.com/maps/place/Vivekanand+Education+Society's+Institute+Of+Technology+(VESIT)/@19.0457292,72.8876728,17.25z/data=!4m6!3m5!1s0x3be7c8add9569a29:0xb7ad04bf9a389df7!8m2!3d19.0458788!4d72.8892847!16zL20vMDV6MXM0?entry=ttu&g_ep=EgoyMDI2MDkwMi4wIKXMDSoASAFQAw%3D%3D";
const INSTAGRAM_URL = "https://www.instagram.com/aicolegion_vesit/";
const LINKEDIN_URL = "https://www.linkedin.com/company/ai-colegion-vesit/posts/?feedView=all";

// ── Inline SVGs ──────────────────────────────────────────────────────────────
const ContactMailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L1 7" />
  </svg>
);

const ContactPhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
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

const TwitterXIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.254 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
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
              <img src="/logo.png" alt="AI CoLegion Logo" className="ft-brand-logo" />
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
              <a href="mailto:aicolegion@vesit.ves.ac.in" className="ft-contact-item">
                <div className="ft-icon-circle">
                  <ContactMailIcon />
                </div>
                <span>aicolegion@vesit.ves.ac.in</span>
              </a>

              <a href="tel:+919876543210" className="ft-contact-item">
                <div className="ft-icon-circle">
                  <ContactPhoneIcon />
                </div>
                <span>+91 98765 43210</span>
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
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="ft-social-icon" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="ft-social-icon" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="ft-social-icon" aria-label="X (Twitter)">
                <TwitterXIcon />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="ft-social-icon" aria-label="YouTube">
                <YouTubeIcon />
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
