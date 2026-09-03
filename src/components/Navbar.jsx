// src/components/Navbar.jsx
// Sticky navigation bar with GSAP load animation

import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { gsap } from '../utils/gsapConfig';
import MobileMenu from './MobileMenu';
import { siteConfig } from '../data/siteConfig';
import { useIsMobile } from '../hooks/useMediaQuery';

// SVG Logo — circuit-node brain mark
const AICLogo = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-label="AI CoLegion logo icon">
    {/* Brain outline with circuit nodes */}
    <circle cx="20" cy="20" r="8" stroke="#00D4FF" strokeWidth="1.5" fill="none" />
    <circle cx="20" cy="8" r="2.5" fill="#00D4FF" />
    <circle cx="32" cy="14" r="2.5" fill="#00D4FF" />
    <circle cx="32" cy="26" r="2.5" fill="#00D4FF" />
    <circle cx="20" cy="32" r="2.5" fill="#00D4FF" />
    <circle cx="8" cy="26" r="2.5" fill="#00D4FF" />
    <circle cx="8" cy="14" r="2.5" fill="#00D4FF" />
    {/* Circuit lines */}
    <line x1="20" y1="10.5" x2="20" y2="12" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="29.8" y1="15.2" x2="28.1" y2="16.2" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="29.8" y1="24.8" x2="28.1" y2="23.8" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="20" y1="29.5" x2="20" y2="28" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="10.2" y1="24.8" x2="11.9" y2="23.8" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="10.2" y1="15.2" x2="11.9" y2="16.2" stroke="#00D4FF" strokeWidth="1.2" />
    {/* Center dot */}
    <circle cx="20" cy="20" r="2" fill="#00D4FF" />
  </svg>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();
  const isMobile = useIsMobile();

  // Page load animation scoped via gsap.context()
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        nav,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 }
      );
    }, nav);

    return () => ctx.revert();
  }, []);

  // Scroll detection for shadow
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    if (href.startsWith('/#')) {
      const id = href.slice(2);
      if (location.pathname !== '/') {
        window.location.href = href;
        return;
      }
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={navRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 80,
          background: 'var(--bg-primary)',
          borderBottom: '1px solid var(--border)',
          boxShadow: isScrolled ? '0 4px 24px rgba(0,0,0,0.4)' : 'none',
          transition: 'box-shadow 0.3s ease',
        }}
        role="banner"
      >
        <div className="container-site">
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: '68px',
              gap: '24px',
            }}
            aria-label="Main navigation"
          >
            {/* Logo */}
            <Link
              to="/"
              style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}
              aria-label="AI CoLegion — Home"
            >
              <AICLogo size={32} />
              <span
                style={{
                  fontWeight: 700,
                  fontSize: '1.0625rem',
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                }}
              >
                AI CoLegion
              </span>
            </Link>

            {/* Desktop Nav Links */}
            {!isMobile && (
              <ul
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '32px',
                  listStyle: 'none',
                  flex: 1,
                  justifyContent: 'center',
                }}
              >
                {siteConfig.nav.map((item) =>
                  item.href.startsWith('/#') ? (
                    <li key={item.label}>
                      <button
                        className="nav-link"
                        onClick={() => handleNavClick(item.href)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          fontFamily: 'var(--font-primary)',
                        }}
                      >
                        {item.label}
                      </button>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        className="nav-link"
                        style={{
                          color:
                            location.pathname === item.href
                              ? 'var(--text-primary)'
                              : 'var(--text-secondary)',
                        }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            )}

            {/* Right Side */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
              {!isMobile && (
                <Link to="/register" className="btn btn-primary" style={{ padding: '10px 22px', fontSize: '0.875rem' }}>
                  Register
                </Link>
              )}

              {/* Hamburger */}
              {isMobile && (
                <button
                  onClick={() => setIsMenuOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={isMenuOpen}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    padding: '10px',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '44px',
                    minWidth: '44px',
                    transition: 'color 0.2s, border-color 0.2s',
                  }}
                >
                  <Menu size={22} />
                </button>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Navbar;
