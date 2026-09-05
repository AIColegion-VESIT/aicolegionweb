// src/landing/LandingHero.jsx
// Main Landing Hero Component

import Navbar from './Navbar';
import Logo from './Logo';
import ParticleWaveCanvas from './ParticleWaveCanvas';
import './LandingHero.css';

const LandingHero = () => {
  return (
    <section id="home" className="landing-hero-section" aria-label="Landing Hero">
      {/* ── Top Navigation Bar ── */}
      <Navbar />

      {/* ── Interactive Galaxy Background Canvas ── */}
      <ParticleWaveCanvas />

      {/* ── Hero Main Content Stack ── */}
      <div className="landing-hero-content-wrapper">
        {/* Brand Logo */}
        <div className="landing-logo-wrapper">
          <Logo />
        </div>

        {/* Top Dash Accent */}
        <div className="landing-top-dash" aria-hidden="true" />

        {/* 3-Line Headline */}
        <h1 className="landing-hero-headline">
          <span className="headline-line1">BUILDING THE</span>
          <span className="headline-line2">INTELLIGENCE</span>
          <span className="headline-line3">OF TOMORROW.</span>
        </h1>

        {/* Department / Sub-strip Text */}
        <p className="landing-hero-substrip">
          PEOPLE <span className="separator">×</span> IDEAS <span className="separator">×</span> TECHNOLOGY <span className="separator">×</span> IMPACT
        </p>

        {/* CTA Buttons */}
        <div className="landing-hero-actions">
          <a href="#events" className="landing-btn landing-btn-primary-gradient">
            EXPLORE EVENTS
            <span className="arrow-icon" aria-hidden="true">→</span>
          </a>

          <a href="#council" className="landing-btn landing-btn-secondary-underline">
            MEET THE COUNCIL
          </a>
        </div>
      </div>
    </section>
  );
};

export default LandingHero;
