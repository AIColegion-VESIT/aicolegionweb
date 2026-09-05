// src/components/Footer.jsx
// Circuit Folk Footer — deep violet band with folk embellishments

import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Globe, Link2, AtSign, MessageCircle, MapPin, Mail } from 'lucide-react';
import Logo from './Logo';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Council', to: '/council' },
  { label: 'Contact', to: '/contact' },
  { label: 'Register', to: '/register' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      style={{
        width: '100%',
        background: '#0E071A',
        color: 'var(--text-primary)',
        borderTop: '4px solid #3D1B68',
        paddingTop: '48px',
        paddingBottom: '56px',
      }}
    >
      <div className="container-site">
        {/* Top Folk Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '32px',
            marginBottom: '32px',
            borderBottom: '1px solid #261142',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6875rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#E0901C',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#B23A18', fontWeight: 700, fontSize: '1rem' }}>✤</span>
            AI COLEGION • VESIT
          </span>
          <span style={{ color: 'rgba(229,216,192,0.7)', letterSpacing: '0.14em' }}>
            DEPT. OF AI &amp; DATA SCIENCE
          </span>
          <span style={{ color: '#B23A18', fontWeight: 700, fontSize: '1rem' }}>✤</span>
        </div>

        {/* Main Footer Columns */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '32px',
          }}
        >
          {/* Row 1: Brand + Links + Social */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '40px',
              width: '100%',
            }}
          >
            {/* Brand */}
            <div>
              <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <Logo size={30} />
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: '1.125rem',
                    color: 'var(--text-primary)',
                    letterSpacing: '0.04em',
                  }}
                >
                  AI CoLegion
                </span>
              </Link>
              <p
                style={{
                  fontFamily: 'var(--font-primary)',
                  fontSize: '0.875rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.7,
                  maxWidth: '260px',
                  textTransform: 'none',
                }}
              >
                The official AI council of VESIT, Mumbai. Building, learning, and experimenting with AI together.
              </p>

              {/* Social Icons */}
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                {[
                  { href: siteConfig.social.github, Icon: Globe, label: 'GitHub' },
                  { href: siteConfig.social.linkedin, Icon: Link2, label: 'LinkedIn' },
                  { href: siteConfig.social.instagram, Icon: AtSign, label: 'Instagram' },
                ].map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      border: '1px solid rgba(224,144,28,0.6)',
                      background: '#180B2B',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-primary)',
                      transition: 'color 0.2s ease, border-color 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#E0901C';
                      e.currentTarget.style.borderColor = '#E0901C';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--text-primary)';
                      e.currentTarget.style.borderColor = 'rgba(224,144,28,0.6)';
                    }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '20px',
                }}
              >
                Quick Links
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {quickLinks.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: '0.9375rem',
                        color: 'var(--text-secondary)',
                        transition: 'color 0.2s ease',
                        textTransform: 'none',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#E0901C')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '20px',
                }}
              >
                Contact
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <MapPin size={15} color="#E0901C" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <p style={{ fontFamily: 'var(--font-primary)', fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6, textTransform: 'none' }}>
                    {siteConfig.contact.address}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <Mail size={15} color="#E0901C" style={{ flexShrink: 0 }} />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    style={{ fontFamily: 'var(--font-primary)', fontSize: '0.875rem', color: 'var(--text-muted)', transition: 'color 0.2s ease', textTransform: 'none' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#E0901C')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ marginTop: '24px', fontSize: '0.6875rem', padding: '10px 20px', gap: '8px' }}
              >
                <MessageCircle size={15} />
                Join our WhatsApp Channel
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            style={{
              width: '100%',
              borderTop: '1px solid #261142',
              paddingTop: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'none' }}>
              © {currentYear} AI CoLegion, VESIT. All rights reserved.
            </p>
            <p style={{ fontFamily: 'var(--font-primary)', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'none' }}>
              Built with ♥ by the AI CoLegion team
            </p>
          </div>

          {/* Bottom Folk Trim */}
          <div
            style={{
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.5625rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(189,176,160,0.4)',
            }}
          >
            • ◈ • CIRCUIT FOLK INTERFACE SYSTEM • VESIT MUMBAI • ◈ •
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
