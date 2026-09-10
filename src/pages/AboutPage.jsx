// src/pages/AboutPage.jsx
// About Page — luxury editorial black + warm gold theme

import AboutSection from '../components/AboutSection';
import WhyJoinSection from '../components/WhyJoinSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import SparkChamber from '../components/SparkChamber';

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
    </main>

    <Footer />
    <ScrollToTop />
  </div>
);

export default AboutPage;
