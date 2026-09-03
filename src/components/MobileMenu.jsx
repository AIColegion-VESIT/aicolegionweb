// src/components/MobileMenu.jsx
// Mobile navigation drawer animated via GSAP timeline and scoped context

import { useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from '../utils/gsapConfig';
import { X, Globe, AtSign, Link2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const MobileMenu = ({ isOpen, onClose }) => {
  const containerRef = useRef(null);
  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const tlRef = useRef(null);
  const location = useLocation();

  // Close on route change
  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // GSAP Animation for slide-in drawer and staggered links
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });

      tl.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );

      tl.fromTo(
        panelRef.current,
        { x: '100%' },
        { x: '0%', duration: 0.38, ease: 'power3.out' },
        '-=0.2'
      );

      tl.fromTo(
        '.mobile-nav-item',
        { opacity: 0, x: 25 },
        { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out', stagger: 0.05 },
        '-=0.2'
      );

      tlRef.current = tl;
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Play or reverse timeline based on isOpen
  useEffect(() => {
    if (tlRef.current) {
      if (isOpen) {
        tlRef.current.play();
      } else {
        tlRef.current.reverse();
      }
    }
  }, [isOpen]);

  const handleNavClick = useCallback(
    (href) => {
      onClose();
      if (href.startsWith('/#')) {
        const id = href.slice(2);
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 350);
      }
    },
    [onClose]
  );

  return (
    <div
      ref={containerRef}
      style={{
        display: isOpen ? 'block' : 'none',
        pointerEvents: isOpen ? 'all' : 'none',
      }}
    >
      {/* Backdrop */}
      <div
        ref={backdropRef}
        className="mobile-menu-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className="mobile-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <span
            style={{
              fontFamily: 'var(--font-primary)',
              fontWeight: 700,
              fontSize: '1.125rem',
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
            }}
          >
            AI CoLegion
          </span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '8px',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '44px',
              minWidth: '44px',
              transition: 'color 0.2s ease, border-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--accent-primary)';
              e.currentTarget.style.borderColor = 'var(--accent-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav style={{ flex: 1 }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {siteConfig.nav.map((item) => (
              <li key={item.label} className="mobile-nav-item">
                {item.href.startsWith('/#') ? (
                  <button
                    onClick={() => handleNavClick(item.href)}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '14px 0',
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid var(--border)',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-primary)',
                      letterSpacing: '-0.01em',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    to={item.href}
                    onClick={onClose}
                    style={{
                      display: 'block',
                      padding: '14px 0',
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      borderBottom: '1px solid var(--border)',
                      letterSpacing: '-0.01em',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
        <div className="mobile-nav-item" style={{ marginTop: '32px' }}>
          <Link
            to="/register"
            onClick={onClose}
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Register for Event
          </Link>
        </div>

        {/* Social Links */}
        <div className="mobile-nav-item" style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
          {[
            { href: siteConfig.social.github, icon: Globe, label: 'GitHub' },
            { href: siteConfig.social.instagram, icon: AtSign, label: 'Instagram' },
            { href: siteConfig.social.linkedin, icon: Link2, label: 'LinkedIn' },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                color: 'var(--text-muted)',
                transition: 'color 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
