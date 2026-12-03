// src/landing/Navbar.jsx
// Floating glass pill-shaped top navigation bar with dynamic route tracking and scroll state
// Rendered once globally in App.jsx

import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import './LandingHero.css';

const NAV_LINKS = [
  { label: 'Home', href: '/', checkActive: (path) => path === '/' },
  { label: 'About', href: '/about', checkActive: (path) => path === '/about' },
  { label: 'Events', href: '/events', checkActive: (path) => path.startsWith('/events') || path.startsWith('/gallery') },
  { label: 'Council', href: '/council', checkActive: (path) => path === '/council' || path === '/team' },
  { label: 'Contact', href: '/contact', checkActive: (path) => path === '/contact' },
];

const Navbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 30);
  const pillRef = useRef(null);
  const itemRefs = useRef([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const updateIndicator = useCallback(() => {
    const activeIdx = NAV_LINKS.findIndex((l) => l.checkActive(location.pathname));
    const el = itemRefs.current[activeIdx];
    const pill = pillRef.current;
    if (!el || !pill) {
      setIndicator((prev) => ({ ...prev, ready: false }));
      return;
    }
    const pad = Math.min(14, el.offsetWidth * 0.22);
    setIndicator({
      left: el.offsetLeft + pad,
      width: Math.max(16, el.offsetWidth - pad * 2),
      ready: true,
    });
  }, [location.pathname]);

  useLayoutEffect(() => {
    updateIndicator();
    const raf = requestAnimationFrame(updateIndicator);
    window.addEventListener('resize', updateIndicator);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [updateIndicator, isScrolled]);

  return (
    <header className="landing-nav-bar" aria-label="Site Navigation">
      <Link to="/" className="ves-corner-logo" aria-label="VESIT — Home">
        <img src="/VESlogo.png" alt="VESIT Logo" className="ves-corner-logo-img" />
      </Link>

      <nav className={`landing-nav-container ${isScrolled ? 'scrolled' : ''}`} aria-label="Main Navigation">
        <div ref={pillRef} className={`landing-nav-pill ${isScrolled ? 'scrolled' : ''}`}>
          {NAV_LINKS.map((link, idx) => {
            const isActive = link.checkActive(location.pathname);
            return (
              <Link
                key={link.label}
                ref={(el) => { itemRefs.current[idx] = el; }}
                to={link.href}
                className={`landing-nav-item ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          {indicator.ready && (
            <span
              className="landing-nav-underline"
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
              }}
            />
          )}
        </div>
      </nav>

      <div className="landing-nav-spacer" aria-hidden="true" />
    </header>
  );
};

export default Navbar;
