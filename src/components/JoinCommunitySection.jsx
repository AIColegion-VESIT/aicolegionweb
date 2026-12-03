// src/components/JoinCommunitySection.jsx
// Final "Our Community" section with tagline & WhatsApp community CTA button

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../data/siteConfig';
import { ArrowRight, MessageCircle } from 'lucide-react';

/* ── Palette matching luxury editorial dark theme ── */
const T = {
  gold:        '#C9A96E',
  goldBright:  '#D5B26A',
  cream:       '#EDE5D0',
  body:        '#AFA090',
  label:       '#6A6055',
  ruleDim:     'rgba(201,169,110,0.15)',
  bgCard:      'rgba(16, 14, 12, 0.75)',
};

const JoinCommunitySection = () => {
  const contentRef = useScrollAnimation({ y: 20, duration: 0.7 });

  const whatsappUrl = siteConfig?.social?.whatsapp || 'https://chat.whatsapp.com/Kg3FfNCpHERCwO0PfzbUYF';

  return (
    <section
      id="our-community"
      style={{
        background: 'transparent',
        padding: 'clamp(56px, 7vw, 90px) clamp(20px, 4vw, 48px)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="Our Community"
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div
          ref={contentRef}
          style={{
            maxWidth: '780px',
            textAlign: 'left',
          }}
        >
          {/* Section Heading — Our Community */}
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
              fontWeight: 400,
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              lineHeight: 1.25,
              letterSpacing: '-0.012em',
              color: T.cream,
              margin: '0 0 16px 0',
            }}
          >
            Our{' '}
            <em style={{ color: T.gold, fontStyle: 'italic', fontWeight: 400 }}>
              Community
            </em>
          </h2>

          {/* Tagline Line as in requested image */}
          <p
            style={{
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: 'clamp(0.95rem, 1.2vw, 1.1rem)',
              color: T.body,
              lineHeight: 1.7,
              maxWidth: '680px',
              margin: '0 0 32px 0',
              fontWeight: 400,
              letterSpacing: '0.01em',
            }}
          >
            A bigger, bolder and more inclusive AI community — more students, more ideas, more impact.
          </p>

          {/* Latest Community CTA Button */}
          <div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="jc-cta-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                minHeight: '44px',
                padding: '12px 28px',
                borderRadius: '9999px',
                background: '#C9A96E',
                border: '1px solid #C9A96E',
                color: '#0A0807',
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'background-color 260ms cubic-bezier(0.22, 1, 0.36, 1), border-color 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <MessageCircle size={17} />
              <span>Latest Community</span>
              <ArrowRight size={15} className="jc-cta-arrow" style={{ transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)' }} />
            </a>
          </div>
          <style>{`
            @media (hover: hover) {
              .jc-cta-btn:hover { background: #D7BA83 !important; border-color: #D7BA83 !important; }
              .jc-cta-btn:hover .jc-cta-arrow { transform: translateX(4px); }
            }
            .jc-cta-btn:active { transform: scale(0.98); }
            @media (prefers-reduced-motion: reduce) {
              .jc-cta-btn, .jc-cta-arrow { transition: none !important; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
};

export default JoinCommunitySection;
