// src/components/Footer.jsx
// Refined Editorial Obsidian & Gold Footer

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
        background: '#07080A',
        color: '#EDE8E1',
        borderTop: '1px solid rgba(255, 255, 255, 0.10)',
        paddingTop: '56px',
        paddingBottom: '60px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div className="container-site" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px' }}>
        {/* Top Header Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '28px',
            marginBottom: '36px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#E8BD8C',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#F59E0B', fontWeight: 700, fontSize: '1rem' }}>✤</span>
            AI COLEGION • VESIT
          </span>
          <span style={{ color: '#D4CFCA', letterSpacing: '0.16em', fontWeight: 600 }}>
            DEPT. OF AI &amp; DATA SCIENCE
          </span>
          <span style={{ color: '#F59E0B', fontWeight: 700, fontSize: '1rem' }}>✤</span>
        </div>

        {/* Main Footer Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '48px',
            width: '100%',
            marginBottom: '48px',
          }}
        >
          {/* Column 1: Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', textDecoration: 'none' }}>
              <Logo size={32} />
              <span
                style={{
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  color: '#FFFFFF',
                  letterSpacing: '0.02em',
                }}
              >
                AI CoLegion
              </span>
            </Link>
            <p
              style={{
                fontSize: '0.9375rem',
                color: '#C8C3BC',
                lineHeight: 1.7,
                maxWidth: '280px',
              }}
            >
              The official AI council of VESIT, Mumbai. Building, learning, and experimenting with AI together.
            </p>

            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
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
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    background: 'rgba(255, 255, 255, 0.04)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#E8BD8C',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#FFFFFF';
                    e.currentTarget.style.borderColor = '#F59E0B';
                    e.currentTarget.style.background = 'rgba(245, 158, 11, 0.15)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#E8BD8C';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#E8BD8C',
                marginBottom: '20px',
              }}
            >
              Quick Links
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {quickLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    style={{
                      fontSize: '0.9375rem',
                      fontWeight: 500,
                      color: '#C8C3BC',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease, transform 0.2s ease',
                      display: 'inline-block',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#FBBF24';
                      e.currentTarget.style.transform = 'translateX(3px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#C8C3BC';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#E8BD8C',
                marginBottom: '20px',
              }}
            >
              Contact
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <MapPin size={17} color="#F59E0B" style={{ marginTop: '3px', flexShrink: 0 }} />
                <p style={{ fontSize: '0.9375rem', color: '#C8C3BC', lineHeight: 1.6 }}>
                  {siteConfig.contact.address}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Mail size={17} color="#F59E0B" style={{ flexShrink: 0 }} />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  style={{
                    fontSize: '0.9375rem',
                    color: '#C8C3BC',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#FBBF24')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#C8C3BC')}
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            {/* WhatsApp CTA Button */}
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                marginTop: '24px',
                padding: '12px 22px',
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
                color: '#07080A',
                fontWeight: 700,
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(245, 158, 11, 0.25)',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.filter = 'brightness(1.1)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(245, 158, 11, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = 'brightness(1)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(245, 158, 11, 0.25)';
              }}
            >
              <MessageCircle size={17} />
              Join our WhatsApp Channel
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          style={{
            width: '100%',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <p style={{ fontSize: '0.8125rem', color: '#A39D96' }}>
            © {currentYear} AI CoLegion, VESIT. All rights reserved.
          </p>
          <p style={{ fontSize: '0.8125rem', color: '#A39D96' }}>
            Built with ♥ by the AI CoLegion team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
