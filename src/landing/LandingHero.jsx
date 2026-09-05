// src/landing/LandingHero.jsx
// Main Landing Hero Component — Refined Editorial AI Council Design

import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Logo from './Logo';
import ParticleWaveCanvas from './ParticleWaveCanvas';
import earthImg from './earth.png';
import './LandingHero.css';

const LandingHero = () => {
  return (
    <section id="home" className="landing-hero-section" aria-label="Landing Hero">
      {/* ── Background Floating Starlight Particle Canvas (APPROVED & UNCHANGED) ── */}
      <ParticleWaveCanvas />

      {/* ── Lower Background Earth Visual Overlay Layer ── */}
      <div className="hero-earth-layer" aria-hidden="true">
        <img src={earthImg} alt="" className="hero-earth-img" />
      </div>

      {/* ── Top Header Navigation Bar (APPROVED & UNCHANGED) ── */}
      <header className="landing-header-bar">
        {/* Centered Floating Nav Pill */}
        <Navbar />
      </header>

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
