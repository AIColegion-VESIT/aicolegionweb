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

  const whatsappUrl = siteConfig?.social?.whatsapp || 'https://whatsapp.com/channel/0029Vafvo4sHgZWjw5TjsS3S';

  return (
    <section
      id="our-community"
      style={{
        background: 'transparent',
        borderTop: `1px solid ${T.ruleDim}`,
        padding: 'clamp(64px, 8vw, 100px) clamp(20px, 4vw, 48px)',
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

          {/* Join Our Community CTA Button */}
          <div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '13px 30px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #C9A96E 0%, #A58447 100%)',
                color: '#0A0807',
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(201, 169, 110, 0.25)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(201, 169, 110, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(201, 169, 110, 0.25)';
              }}
            >
              <MessageCircle size={17} />
              <span>JOIN OUR COMMUNITY</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinCommunitySection;
