// src/components/Footer.jsx
// Site footer with logo, links, social icons, and contact info

import { Link } from 'react-router-dom';
import { Globe, AtSign, Link2, MapPin, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

// Same logo as Navbar
const AICLogo = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-label="AI CoLegion logo icon">
    <circle cx="20" cy="20" r="8" stroke="#00D4FF" strokeWidth="1.5" fill="none" />
    <circle cx="20" cy="8" r="2.5" fill="#00D4FF" />
    <circle cx="32" cy="14" r="2.5" fill="#00D4FF" />
    <circle cx="32" cy="26" r="2.5" fill="#00D4FF" />
    <circle cx="20" cy="32" r="2.5" fill="#00D4FF" />
    <circle cx="8" cy="26" r="2.5" fill="#00D4FF" />
    <circle cx="8" cy="14" r="2.5" fill="#00D4FF" />
    <line x1="20" y1="10.5" x2="20" y2="12" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="29.8" y1="15.2" x2="28.1" y2="16.2" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="29.8" y1="24.8" x2="28.1" y2="23.8" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="20" y1="29.5" x2="20" y2="28" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="10.2" y1="24.8" x2="11.9" y2="23.8" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="10.2" y1="15.2" x2="11.9" y2="16.2" stroke="#00D4FF" strokeWidth="1.2" />
    <circle cx="20" cy="20" r="2" fill="#00D4FF" />
  </svg>
);

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Register', to: '/register' },
  { label: 'Events', href: '/#events' },
  { label: 'About', href: '/#about' },
  { label: 'Team', href: '/#team' },
];

const socialLinks = [
  { href: siteConfig.social.github, icon: Globe, label: 'GitHub' },
  { href: siteConfig.social.instagram, icon: AtSign, label: 'Instagram' },
  { href: siteConfig.social.linkedin, icon: Link2, label: 'LinkedIn' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleAnchorClick = (e, href) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const id = href.slice(2);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container-site">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '48px',
            padding: '64px 0 48px',
          }}
        >
          {/* Brand Column */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <AICLogo size={28} />
              <span
                style={{
                  fontWeight: 700,
                  fontSize: '1rem',
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                }}
              >
                AI CoLegion
              </span>
            </Link>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '260px' }}>
              The official AI council of VESIT, Mumbai. Building, learning, and experimenting with AI together.
            </p>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    color: 'var(--text-muted)',
                    transition: 'color 0.2s ease, border-color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--accent-primary)';
                    e.currentTarget.style.borderColor = 'var(--accent-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-muted)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                  }}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '20px',
              }}
            >
              Quick Links
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {quickLinks.map(({ label, to, href }) => (
                <li key={label}>
                  {to ? (
                    <Link
                      to={to}
                      style={{
                        fontSize: '0.9375rem',
                        color: 'var(--text-secondary)',
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                    >
                      {label}
                    </Link>
                  ) : (
                    <a
                      href={href}
                      onClick={(e) => handleAnchorClick(e, href)}
                      style={{
                        fontSize: '0.9375rem',
                        color: 'var(--text-secondary)',
                        transition: 'color 0.2s ease',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                    >
                      {label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '20px',
              }}
            >
              Contact
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <MapPin size={16} color="var(--accent-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {siteConfig.contact.address}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Mail size={16} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-muted)',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-primary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid var(--border)',
            padding: '24px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
            © {currentYear} AI CoLegion, VESIT. All rights reserved.
          </p>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
            Built with ♥ by the AI CoLegion team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
