// src/components/Navbar.jsx
// Circuit Folk sticky navigation bar with folk-circuit emblem

import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { gsap } from '../utils/gsapConfig';
import MobileMenu from './MobileMenu';
import { siteConfig } from '../data/siteConfig';
import { useIsMobile } from '../hooks/useMediaQuery';
import Logo from './Logo';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();
  const isMobile = useIsMobile();

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(nav,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 }
      );
    }, nav);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        ref={navRef}
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: 'rgba(10, 5, 20, 0.97)',
          borderBottom: '2px solid #3D1B68',
          backdropFilter: 'blur(4px)',
          boxShadow: isScrolled ? '0 4px 24px rgba(0,0,0,0.6)' : 'none',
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
              height: '80px',
              gap: '24px',
            }}
            aria-label="Main navigation"
          >
            {/* Brand Logo */}
            <Link
              to="/"
              style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}
              aria-label="AI CoLegion — Home"
            >
              {/* Logo Frame Box */}
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: '#0E071A',
                  border: '2px solid #B23A18',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  padding: '5px',
                  transition: 'border-color 0.2s, background 0.2s',
                }}
              >
                <img
                  src="/logo.png"
                  alt="AI CoLegion Logo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: '1.25rem',
                    letterSpacing: '0.04em',
                    color: 'var(--text-primary)',
                    lineHeight: 1,
                  }}
                >
                  AI CoLegion
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.625rem',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: '#B23A18',
                    marginTop: '2px',
                  }}
                >
                  VESIT AI Council
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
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
                {siteConfig.nav.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        className={`nav-link ${isActive ? 'active' : ''}`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Right CTA */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
              {!isMobile && (
                <Link
                  to="/register"
                  className="btn btn-primary"
                  style={{ padding: '10px 24px', fontSize: '0.7rem', borderRadius: '999px' }}
                >
                  Register
                </Link>
              )}

              {isMobile && (
                <button
                  onClick={() => setIsMenuOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={isMenuOpen}
                  style={{
                    background: '#0E071A',
                    border: '2px solid #E0901C',
                    borderRadius: '8px',
                    padding: '10px',
                    cursor: 'pointer',
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '44px',
                    minWidth: '44px',
                  }}
                >
                  <Menu size={22} />
                </button>
              )}
            </div>
          </nav>
        </div>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Navbar;
