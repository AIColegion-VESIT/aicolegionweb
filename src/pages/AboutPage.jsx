// src/pages/AboutPage.jsx
// About Page — luxury editorial black + warm gold theme

import AboutSection from '../components/AboutSection';
import WhyJoinSection from '../components/WhyJoinSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import SparkChamber from '../components/SparkChamber';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/* ── Palette (matches AboutSection exactly) ── */
const T = {
  bg:     '#07080A',
  gold:   '#C9A96E',
  cream:  '#EDE5D0',
  body:   '#AFA090',
  label:  '#6A6055',
  rule:   'rgba(201,169,110,0.35)',
  bgCard: 'rgba(16, 14, 12, 0.75)',
};

const AboutPage = () => (
  <div
    style={{
      minHeight: '100vh',
      background: '#07080A',
      color: T.cream,
      overflowX: 'hidden',
      position: 'relative',
    }}
  >
    {/* Atmospheric spark chamber background & ambient lighting (same as Events page) */}
    <SparkChamber bgColor="#07080A" opacity={0.78} emissionRate={1.05} fieldStrength={1.1} blur="1px" />

    {/* Atmospheric Ambient Glow Accents */}
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute -top-[10%] left-1/4 w-[700px] h-[700px] rounded-full bg-[#F59E0B]/[0.09] blur-[140px]" />
      <div className="absolute top-1/2 -right-[5%] w-[600px] h-[600px] rounded-full bg-[#D97706]/[0.08] blur-[130px]" />
      <div className="absolute bottom-[10%] left-[5%] w-[650px] h-[650px] rounded-full bg-[#B45309]/[0.07] blur-[150px]" />
    </div>

    <main style={{ position: 'relative', zIndex: 1 }}>
      {/* ══════════════════════════════════════════════════════════════════
          ABOUT HERO — full editorial section
      ══════════════════════════════════════════════════════════════════ */}
      <AboutSection />

      {/* ══════════════════════════════════════════════════════════════════
          WHY JOIN — wrapped in transparent background
      ══════════════════════════════════════════════════════════════════ */}
      <div>
        <WhyJoinSection />
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          CALL TO ACTION
      ══════════════════════════════════════════════════════════════════ */}
      <section
        style={{
          background: T.bgCard,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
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
            ✦ Join the Council ✦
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
