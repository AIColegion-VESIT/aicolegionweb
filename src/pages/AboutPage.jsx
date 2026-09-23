// src/pages/AboutPage.jsx
// About Page — luxury editorial black + warm gold theme

import AboutSection from '../components/AboutSection';
import WhyJoinSection from '../components/WhyJoinSection';
import FeaturePillarsSection from '../components/FeaturePillarsSection';
import JoinCommunitySection from '../components/JoinCommunitySection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import SparkChamber from '../components/SparkChamber';
import ParticleWaveCanvas from '../landing/ParticleWaveCanvas';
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
      color: '#EDE5D0',
      overflowX: 'hidden',
      position: 'relative',
    }}
  >
    {/* Landing page starlight particle background animation */}
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <ParticleWaveCanvas />
    </div>

    <main style={{ position: 'relative', zIndex: 1 }}>
      {/* ══════════════════════════════════════════════════════════════════
          ABOUT HERO — full editorial section
      ══════════════════════════════════════════════════════════════════ */}
      <AboutSection />

      {/* ══════════════════════════════════════════════════════════════════
          NUMBERS & IMPACT — 3 stat boxes
      ══════════════════════════════════════════════════════════════════ */}
      <WhyJoinSection />

      {/* ══════════════════════════════════════════════════════════════════
          FEATURE PILLARS — 4 wide rectangular boxes stacked vertically
      ══════════════════════════════════════════════════════════════════ */}
      <FeaturePillarsSection />

      {/* ══════════════════════════════════════════════════════════════════
          OUR COMMUNITY — final tagline & WhatsApp link CTA
      ══════════════════════════════════════════════════════════════════ */}
      <JoinCommunitySection />
    </main>

    <Footer />
    <ScrollToTop />
  </div>
);

export default AboutPage;
