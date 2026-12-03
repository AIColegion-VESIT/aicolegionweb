// src/landing/Navbar.jsx
// Floating glass pill-shaped top navigation bar with dynamic route tracking and scroll state
// Rendered once globally in App.jsx

import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './LandingHero.css';

const Navbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 30);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    // Set initial scroll state
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/', checkActive: (path) => path === '/' },
    { label: 'About', href: '/about', checkActive: (path) => path === '/about' },
    { label: 'Events', href: '/events', checkActive: (path) => path.startsWith('/events') || path.startsWith('/gallery') },
    { label: 'Council', href: '/council', checkActive: (path) => path === '/council' || path === '/team' },
    { label: 'Contact', href: '/contact', checkActive: (path) => path === '/contact' },
  ];

  return (
    <>
      <Link to="/" className="ves-corner-logo" aria-label="VESIT — Home">
        <img src="/VESlogo.png" alt="VESIT Logo" className="ves-corner-logo-img" />
      </Link>
      <div
        className="landing-nav-fixed"
        aria-label="Site Navigation"
      >
        <nav className={`landing-nav-container ${isScrolled ? 'scrolled' : ''}`} aria-label="Main Navigation">
          <div className={`landing-nav-pill ${isScrolled ? 'scrolled' : ''}`}>
            {navLinks.map((link) => {
              const isActive = link.checkActive(location.pathname);
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`landing-nav-item ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
