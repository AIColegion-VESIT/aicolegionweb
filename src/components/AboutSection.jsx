// src/components/AboutSection.jsx
// About Section â€” luxury editorial design: near-black bg, warm gold, cream serif typography

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../data/siteConfig';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/* â”€â”€â”€ Design tokens matching the reference image exactly â”€â”€â”€ */
const T = {
  bg:      '#0A0807',   // near-black warm
  gold:    '#C9A96E',   // warm champagne gold
  goldDim: 'rgba(201,169,110,0.55)',
  cream:   '#EDE5D0',   // warm ivory
  body:    '#AFA090',   // warm medium grey
  label:   '#6A6055',   // dark warm grey
  rule:    'rgba(201,169,110,0.35)',
};

/* â”€â”€â”€ SVG Orbit Rings â€” exact aesthetic from the image â”€â”€â”€ */
const OrbitRings = () => (
  <svg
    viewBox="0 0 520 380"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: '100%', maxWidth: '500px', display: 'block' }}
    aria-hidden="true"
  >
    {/* Outer orbit ellipse */}
    <ellipse
      cx="248" cy="192"
      rx="228" ry="144"
      stroke={T.gold}
      strokeWidth="0.85"
      transform="rotate(-23 248 192)"
      opacity="0.72"
    />
    {/* Inner orbit ellipse */}
    <ellipse
      cx="248" cy="192"
      rx="182" ry="122"
      stroke={T.gold}
      strokeWidth="0.75"
      transform="rotate(13 248 192)"
      opacity="0.65"
    />
    {/* Orbit dot â€” far right (large) */}
    <circle cx="454" cy="176" r="5.5" fill={T.gold} />
    {/* Orbit dot â€” bottom left (medium) */}
    <circle cx="80"  cy="288" r="3.5" fill={T.gold} opacity="0.88" />
    {/* Orbit dot â€” bottom right (small) */}
    <circle cx="332" cy="308" r="2.5" fill={T.gold} opacity="0.7" />
  </svg>
);

/* â”€â”€â”€ Tag row: PEOPLE Ã— IDEAS Ã— TECHNOLOGY Ã— IMPACT â”€â”€â”€ */
const TAGS = ['PEOPLE', 'IDEAS', 'TECHNOLOGY', 'IMPACT'];

const AboutSection = () => {
  const leftRef  = useScrollAnimation({ y: 28, duration: 0.9 });
  const rightRef = useScrollAnimation({ y: 28, duration: 0.9, delay: 0.18 });

  return (
    <section
      id="about"
      style={{
        background: T.bg,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '0',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="About AI CoLegion"
    >
      {/* â”€â”€ TOP: "â”€â”€ ABOUT â”€â”€" label â”€â”€ */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '14px',
          padding: 'clamp(48px, 7vw, 80px) 0 clamp(36px, 5vw, 60px)',
        }}
      >
        <span style={{ flex: '0 0 48px', height: '1px', background: T.rule }} />
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            letterSpacing: '0.32em',
            color: T.cream,
            opacity: 0.75,
            textTransform: 'uppercase',
          }}
        >
          ABOUT
        </span>
        <span style={{ flex: '0 0 48px', height: '1px', background: T.rule }} />
      </div>

      {/* â”€â”€ MAIN CONTENT: two-column â”€â”€ */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)',
          gap: 'clamp(40px, 6vw, 80px)',
          padding: '0 clamp(24px, 5vw, 80px)',
          alignItems: 'center',
        }}
        className="about-two-col"
      >
        {/* â•â•â•â• LEFT â€” Text content â•â•â•â• */}
        <div
          ref={leftRef}
          style={{ display: 'flex', gap: 'clamp(16px, 2.5vw, 28px)', alignItems: 'flex-start' }}
        >
          {/* Thin vertical gold bar */}
          <div
            style={{
              flexShrink: 0,
              width: '2px',
              height: 'clamp(160px, 20vw, 220px)',
              background: `linear-gradient(180deg, ${T.gold} 0%, transparent 100%)`,
              opacity: 0.75,
              marginTop: '8px',
            }}
          />

          <div>
            {/* â”€â”€ Main serif heading â”€â”€ */}
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                fontWeight: 400,
                fontSize: 'clamp(2.8rem, 5.5vw, 5rem)',
                lineHeight: 1.12,
                letterSpacing: '-0.01em',
                marginBottom: 'clamp(16px, 2.5vw, 28px)',
                textTransform: 'none',
              }}
            >
              <span style={{ color: T.cream, display: 'block' }}>
                Curiosity
              </span>
              <em
                style={{
                  color: T.gold,
                  fontStyle: 'italic',
                  display: 'block',
                  fontWeight: 400,
                }}
              >
                Builds What&apos;s Next.
              </em>
            </h2>

            {/* â”€â”€ Body text â”€â”€ */}
            <p
              style={{
                fontFamily: 'var(--font-primary)',
                fontSize: 'clamp(0.875rem, 1.4vw, 1rem)',
                color: T.body,
                lineHeight: 1.8,
                maxWidth: '460px',
                marginBottom: 'clamp(20px, 3vw, 32px)',
                fontWeight: 400,
              }}
            >
              {siteConfig.aboutText[0]}
            </p>

            {/* â”€â”€ Short gold rule â”€â”€ */}
            <div
              style={{
                width: '36px',
                height: '1px',
                background: T.gold,
                opacity: 0.7,
                marginBottom: 'clamp(16px, 2.5vw, 24px)',
              }}
            />

            {/* â”€â”€ Tag row â”€â”€ */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0',
                alignItems: 'center',
                marginBottom: 'clamp(28px, 4vw, 44px)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.595rem',
                letterSpacing: '0.18em',
                color: T.label,
                textTransform: 'uppercase',
              }}
            >
              {TAGS.map((tag, i) => (
                <span key={tag} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {tag}
                  {i < TAGS.length - 1 && (
                    <span style={{ color: T.goldDim, margin: '0 4px', fontSize: '0.5rem' }}>Ã—</span>
                  )}
                </span>
              ))}
            </div>

            {/* â”€â”€ CTA: circle arrow + "OUR JOURNEY" â”€â”€ */}
            <Link
              to="/events"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '18px',
                textDecoration: 'none',
              }}
            >
              <span
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  border: `1px solid ${T.gold}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: T.gold,
                  flexShrink: 0,
                  transition: 'background 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(201,169,110,0.12)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
              >
                <ArrowRight size={16} />
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.22em',
                  color: T.cream,
                  opacity: 0.65,
                  textTransform: 'uppercase',
                }}
              >
                Our Journey
              </span>
            </Link>
          </div>
        </div>

        {/* â•â•â•â• RIGHT â€” Orbit SVG + word labels â•â•â•â• */}
        <div ref={rightRef} style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <OrbitRings />

            {/* Floating word labels â€” positioned inside orbit area */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                right: '10%',
                transform: 'translateY(-50%)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                textAlign: 'right',
              }}
            >
              {['LEARN', 'COLLABORATE', 'CREATE', 'IMPACT'].map((word) => (
                <span
                  key={word}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.58rem',
                    letterSpacing: '0.26em',
                    color: T.cream,
                    opacity: 0.42,
                    textTransform: 'uppercase',
                  }}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* â”€â”€ BOTTOM BAR: tagline + slide counter â”€â”€ */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 'clamp(24px, 4vw, 40px) clamp(24px, 5vw, 80px)',
          borderTop: `1px solid ${T.rule}`,
          marginTop: 'clamp(36px, 5vw, 60px)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.565rem',
            letterSpacing: '0.22em',
            color: T.label,
            textTransform: 'uppercase',
          }}
        >
          Same Minds. A Smarter Tomorrow.
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ width: '32px', height: '1px', background: T.rule }} />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.565rem',
              letterSpacing: '0.12em',
              color: T.label,
            }}
          >
            01&ensp;/&ensp;03
          </span>
        </div>
      </div>

      {/* Responsive single-column on mobile */}
      <style>{`
        @media (max-width: 768px) {
          .about-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;
