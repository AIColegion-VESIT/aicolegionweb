// src/pages/AboutPage.jsx
// About Page — luxury editorial black + warm gold theme

import AboutSection from '../components/AboutSection';
import FeaturePillarsSection from '../components/FeaturePillarsSection';
import JoinCommunitySection from '../components/JoinCommunitySection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import ParticleWaveCanvas from '../landing/ParticleWaveCanvas';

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
