// src/landing/Navbar.jsx
// Floating glass pill-shaped top navigation bar with dynamic route tracking
// Rendered once globally in App.jsx

import { Link, useLocation } from 'react-router-dom';
import './LandingHero.css';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { label: 'Home', href: '/', checkActive: (path) => path === '/' },
    { label: 'About', href: '/about', checkActive: (path) => path === '/about' },
    { label: 'Events', href: '/events', checkActive: (path) => path.startsWith('/events') },
    { label: 'Council', href: '/council', checkActive: (path) => path === '/council' || path === '/team' },
    { label: 'Contact', href: '/contact', checkActive: (path) => path === '/contact' },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        width: 'max-content',
        pointerEvents: 'auto',
      }}
      aria-label="Site Navigation"
    >
      <nav className="landing-nav-container" aria-label="Main Navigation">
        <div className="landing-nav-pill">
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
  );
};

export default Navbar;
