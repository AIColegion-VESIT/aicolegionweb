// src/components/MobileMenu.jsx
// Circuit Folk mobile navigation drawer

import { useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from '../utils/gsapConfig';
import { X, Globe, Link2, AtSign } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Logo from './Logo';

const MobileMenu = ({ isOpen, onClose }) => {
  const containerRef = useRef(null);
  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const tlRef = useRef(null);
  const location = useLocation();

  useEffect(() => { onClose(); }, [location.pathname, onClose]);

  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
      tl.fromTo(panelRef.current, { x: '100%' }, { x: '0%', duration: 0.38, ease: 'power3.out' }, '-=0.2');
      tl.fromTo('.mobile-nav-item', { opacity: 0, x: 25 }, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out', stagger: 0.05 }, '-=0.2');
      tlRef.current = tl;
    }, containerRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (tlRef.current) {
      isOpen ? tlRef.current.play() : tlRef.current.reverse();
    }
  }, [isOpen]);

  const handleNavClick = useCallback((href) => {
    onClose();
    if (href.startsWith('/#')) {
      const id = href.slice(2);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 350);
    }
  }, [onClose]);

  return (
    <div
      ref={containerRef}
      style={{ display: isOpen ? 'block' : 'none', pointerEvents: isOpen ? 'all' : 'none' }}
    >
      {/* Backdrop */}
      <div ref={backdropRef} className="mobile-menu-backdrop" onClick={onClose} aria-hidden="true" />

      {/* Panel */}
      <div
        ref={panelRef}
        className="mobile-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Logo size={28} />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '1.125rem', color: 'var(--text-primary)', letterSpacing: '0.04em' }}>
              AI CoLegion
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            style={{
              background: 'transparent',
              border: '2px solid #3D1B68',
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
            onMouseEnter={(e) => { e.currentTarget.style.color = '#E0901C'; e.currentTarget.style.borderColor = '#E0901C'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = '#3D1B68'; }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav style={{ flex: 1 }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {siteConfig.nav.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <li key={item.label} className="mobile-nav-item">
                  <Link
                    to={item.href}
                    onClick={onClose}
                    style={{
                      display: 'block',
                      padding: '14px 0',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      color: isActive ? '#E0901C' : 'var(--text-secondary)',
                      borderBottom: '1px solid #3D1B68',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#E0901C')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = isActive ? '#E0901C' : 'var(--text-secondary)')}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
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

        {/* Social Icons */}
        <div className="mobile-nav-item" style={{ marginTop: '28px', display: 'flex', gap: '16px' }}>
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
                color: 'var(--text-muted)',
                transition: 'color 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#E0901C')}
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
