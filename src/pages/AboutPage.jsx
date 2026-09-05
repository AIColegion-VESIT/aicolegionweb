// src/pages/AboutPage.jsx
// About Page â€” luxury editorial black + warm gold theme

import Navbar from '../landing/Navbar';
import AboutSection from '../components/AboutSection';
import WhyJoinSection from '../components/WhyJoinSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

<<<<<<< HEAD
/* â”€â”€ Palette (matches AboutSection exactly) â”€â”€ */
const T = {
  bg:    '#0A0807',
  gold:  '#C9A96E',
  cream: '#EDE5D0',
  body:  '#AFA090',
  label: '#6A6055',
  rule:  'rgba(201,169,110,0.35)',
  bgCard:'#100E0C',
=======
/* ── Hero pillars shown beneath the headline ── */
const PILLARS = [
  { icon: <Users size={18} color="#E0901C" />, label: 'Student-Led' },
  { icon: <BookOpen size={18} color="#E0901C" />, label: 'Hands-On Learning' },
  { icon: <Lightbulb size={18} color="#E0901C" />, label: 'Real-World AI' },
];

const AboutPage = () => {
  const headerRef  = useScrollAnimation({ y: 28, duration: 0.8 });
  const pillarsRef = useScrollAnimation({ stagger: true, staggerAmount: 0.1, delay: 0.25 });

  return (
    <div style={{ minHeight: '100vh', background: '#07050d', color: '#ffffff', overflowX: 'hidden' }}>

      <main style={{ paddingTop: '88px', paddingBottom: '100px' }}>
        {/* Page Hero / Header */}
        <section
          style={{
            position: 'relative',
            padding: 'clamp(80px, 10vw, 128px) 20px clamp(64px, 8vw, 104px)',
            textAlign: 'center',
            overflow: 'hidden',
          }}
          aria-label="About page hero"
        >
          {/* Radial glow — marigold top centre */}
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
            background: 'radial-gradient(ellipse 72% 52% at 50% -4%, rgba(224,144,28,0.14) 0%, transparent 72%)',
          }} />
          {/* Radial glow — terracotta warm hint */}
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
            background: 'radial-gradient(ellipse 42% 32% at 50% 4%, rgba(178,58,24,0.08) 0%, transparent 68%)',
          }} />
          {/* Subtle dot-grid overlay */}
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
            backgroundImage: `
              linear-gradient(rgba(224,144,28,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(224,144,28,0.04) 1px, transparent 1px)
            `,
            backgroundSize: '56px 56px',
          }} />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '880px', margin: '0 auto' }}>
            <div ref={headerRef}>
              {/* Eyebrow badge */}
              <span className="eyebrow" style={{ marginBottom: '24px' }}>
                The Council &amp; Mission
              </span>

              {/* Main headline */}
              <h1 style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: 'clamp(2.8rem, 5.5vw, 4.4rem)',
                letterSpacing: '-0.005em',
                lineHeight: 1.1,
                color: 'var(--text-primary)',
                marginBottom: '0',
                textTransform: 'uppercase',
              }}>
                About{' '}
                <span style={{ position: 'relative', display: 'inline-block', color: '#E0901C' }}>
                  AI CoLegion
                  <span style={{
                    position: 'absolute',
                    bottom: '-6px',
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'linear-gradient(90deg, #B23A18 0%, #E0901C 50%, #B23A18 100%)',
                    borderRadius: '2px',
                  }} />
                </span>
              </h1>

              {/* Sub-headline */}
              <p style={{
                marginTop: '32px',
                fontSize: 'clamp(1rem, 1.9vw, 1.2rem)',
                color: 'var(--text-secondary)',
                maxWidth: '700px',
                margin: '32px auto 0',
                lineHeight: 1.75,
                fontFamily: 'var(--font-primary)',
              }}>
                The official Artificial Intelligence Council of Vivekanand Education
                Society&apos;s Institute of Technology (VESIT), Mumbai — bridging academic
                theory and real-world AI, one project at a time.
              </p>
            </div>

            {/* Pillar chips */}
            <div
              ref={pillarsRef}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '14px',
                marginTop: '44px',
              }}
            >
              {PILLARS.map((p) => (
                <div
                  key={p.label}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '9px',
                    padding: '9px 22px',
                    borderRadius: '999px',
                    background: 'rgba(224,144,28,0.08)',
                    border: '1px solid rgba(224,144,28,0.32)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.725rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {p.icon}
                  {p.label}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom fade into body */}
          <div aria-hidden="true" style={{
            position: 'absolute',
            bottom: 0, left: 0, right: 0,
            height: '72px',
            background: 'linear-gradient(to bottom, transparent, var(--bg-primary))',
            pointerEvents: 'none', zIndex: 1,
          }} />
        </section>

        {/* ══════════════════════════════════════════
            MISSION + STATS SECTION
        ══════════════════════════════════════════ */}
        <AboutSection />

        {/* ══════════════════════════════════════════
            WHY JOIN SECTION
        ══════════════════════════════════════════ */}
        <WhyJoinSection />

        {/* ══════════════════════════════════════════
            CALL TO ACTION BAR
        ══════════════════════════════════════════ */}
        <section
          className="section-pad"
          style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}
          aria-label="Call to action"
        >
          <div className="container-site" style={{ maxWidth: '680px', textAlign: 'center' }}>
            {/* Decorative rule */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '16px', marginBottom: '36px',
            }}>
              <span style={{ flex: 1, height: '1px', background: 'rgba(224,144,28,0.28)' }} />
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.625rem', fontWeight: 700,
                letterSpacing: '0.22em', textTransform: 'uppercase', color: '#E0901C',
              }}>
                ✦ Join the Council ✦
              </span>
              <span style={{ flex: 1, height: '1px', background: 'rgba(224,144,28,0.28)' }} />
            </div>

            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: 'clamp(1.75rem, 3.5vw, 2.6rem)',
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
              color: 'var(--text-primary)',
              marginBottom: '16px',
            }}>
              Ready to Shape the Future?
            </h2>

            <p style={{
              fontSize: '1rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.72,
              maxWidth: '520px',
              margin: '0 auto 36px',
            }}>
              Join our community of student researchers, competitive coders, and AI enthusiasts.
              Attend an upcoming workshop or register for our flagship hackathon.
            </p>

            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary" style={{ fontSize: '0.9rem', padding: '14px 32px' }}>
                Register for an Event
                <ArrowRight size={17} />
              </Link>
              <Link to="/events" className="btn btn-secondary" style={{ fontSize: '0.9rem', padding: '14px 32px' }}>
                Explore Events
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
>>>>>>> c41fd45cdf0ad61bdcb7c49696e79d87868a90a6
};

const AboutPage = () => (
  <div style={{ minHeight: '100vh', background: T.bg, color: T.cream, overflowX: 'hidden' }}>

    {/* â”€â”€ Sticky Navbar â”€â”€ */}
    <header style={{ position: 'sticky', top: '12px', zIndex: 100 }}>
      <Navbar />
    </header>

    <main>
      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          ABOUT HERO â€” full editorial section
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <AboutSection />

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          WHY JOIN â€” keep existing but reskined bg
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <div style={{ background: T.bg }}>
        <WhyJoinSection />
      </div>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          CALL TO ACTION
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section
        style={{
          background: T.bgCard,
          borderTop: `1px solid ${T.rule}`,
          padding: 'clamp(64px, 8vw, 96px) clamp(24px, 5vw, 80px)',
          textAlign: 'center',
        }}
        aria-label="Call to action"
      >
        {/* Decorative rule */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '16px', marginBottom: '36px',
        }}>
          <span style={{ flex: '0 0 48px', height: '1px', background: T.rule }} />
          <span style={{
            fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', fontWeight: 700,
            letterSpacing: '0.28em', textTransform: 'uppercase', color: T.gold,
          }}>
            âœ¦ Join the Council âœ¦
          </span>
          <span style={{ flex: '0 0 48px', height: '1px', background: T.rule }} />
        </div>

        <h2 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontWeight: 700,
          fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
          letterSpacing: '-0.01em',
          color: T.cream,
          marginBottom: '16px',
          textTransform: 'none',
        }}>
          Ready to Shape the Future?
        </h2>

        <p style={{
          fontSize: 'clamp(0.875rem, 1.4vw, 1rem)',
          color: T.body,
          lineHeight: 1.8,
          maxWidth: '520px',
          margin: '0 auto 36px',
        }}>
          Join our community of student researchers, competitive coders, and AI enthusiasts.
          Attend an upcoming workshop or register for our flagship hackathon.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/register"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '13px 30px',
              border: `1px solid ${T.gold}`,
              borderRadius: '999px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: T.bg,
              background: T.gold,
              textDecoration: 'none',
              transition: 'opacity 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85'; }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
          >
            Register for an Event
            <ArrowRight size={15} />
          </Link>

          <Link
            to="/events"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '13px 30px',
              border: `1px solid ${T.rule}`,
              borderRadius: '999px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: T.cream,
              background: 'transparent',
              textDecoration: 'none',
              transition: 'border-color 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.gold; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.rule; }}
          >
            Explore Events
          </Link>
        </div>
      </section>
    </main>

    <Footer />
    <ScrollToTop />
  </div>
);

export default AboutPage;

