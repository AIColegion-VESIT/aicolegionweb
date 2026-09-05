// src/landing/Navbar.jsx
// Floating glass pill-shaped top navigation bar

import { useState } from 'react';

const Navbar = () => {
  const [activeItem, setActiveItem] = useState('Home');

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Events', href: '#events' },
    { label: 'Council', href: '#council' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="landing-nav-container" aria-label="Main Navigation">
      <div className="landing-nav-pill">
        {navLinks.map((link) => {
          const isActive = activeItem === link.label;
          return (
            <a
              key={link.label}
              href={link.href}
              className={`landing-nav-item ${isActive ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveItem(link.label);
                const target = document.querySelector(link.href);
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              {link.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
