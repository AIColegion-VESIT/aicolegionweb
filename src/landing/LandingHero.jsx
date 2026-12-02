// src/landing/LandingHero.jsx
// Main Landing Hero Component — Refined Editorial AI Council Design

import { Link } from 'react-router-dom';

import Logo from './Logo';
import ParticleWaveCanvas from './ParticleWaveCanvas';
import './LandingHero.css';

const LandingHero = () => {
  return (
    <section id="home" className="landing-hero-section" aria-label="Landing Hero">


      {/* ── Interactive Galaxy Background Canvas ── */}
      <ParticleWaveCanvas />

      {/* ── Lower Background Waves Visual Overlay Layer ── */}
      <div className="hero-waves-layer" aria-hidden="true">
        <img
          src="/hero-waves.png"
          alt=""
          className="hero-waves-img"
          width="1600"
          height="533"
          fetchPriority="high"
        />
      </div>



      {/* ── Left Side Decorative Editorial Column ── */}
      <div className="editorial-side-left" aria-hidden="true">
        <div className="side-vertical-line" />
        <div className="side-text-group">
          <span>INNOVATE</span>
          <span>COLLABORATE</span>
          <span>ELEVATE</span>
          <div className="side-horizontal-line" />
        </div>
      </div>

      {/* ── Right Side Decorative Editorial Column ── */}
      <div className="editorial-side-right" aria-hidden="true">
        <div className="side-text-group">
          <span>STUDENTS</span>
          <span>IDEAS</span>
          <span>REAL IMPACT</span>
        </div>
        <div className="side-vertical-line" />
      </div>

      {/* ── Center Hero Main Stack ── */}
      <main className="landing-hero-content-wrapper">

        {/* Centered Brand Logo above Headline (APPROVED & UNCHANGED) */}
        <div className="hero-center-logo-wrapper">
          <Logo className="hero-center-logo" imgStyle={{ width: 'clamp(95px, 11vw, 135px)' }} />
        </div>

        {/* Editorial Serif Display Headline */}
        <h1 className="hero-editorial-headline">
          <span className="headline-part-2">Beyond Curiosity.</span>
          <span className="headline-part-3">Towards Impact.</span>
        </h1>

        {/* Short Vertical Accent Line */}
        <div className="hero-vertical-divider" aria-hidden="true" />

        {/* Supporting Description */}
        <p className="hero-description">
          The Tech Council of the Artificial Intelligence &amp; Data Science department, driving innovation, collaboration and real-world change.
        </p>

        {/* Action Buttons (APPROVED & UNCHANGED) */}
        <div className="hero-cta-group">
          <Link to="/events" className="landing-btn landing-btn-primary-gradient">
            EXPLORE EVENTS <span className="arrow-icon" aria-hidden="true">→</span>
          </Link>

          <Link to="/council" className="landing-btn landing-btn-secondary-underline">
            MEET THE COUNCIL
          </Link>
        </div>
      </main>
    </section>
  );
};

export default LandingHero;
