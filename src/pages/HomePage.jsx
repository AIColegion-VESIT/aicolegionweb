// src/pages/HomePage.jsx
// Main landing page featuring Hero Curtain Lift reveal transition
// Upcoming Events remains stationary behind Hero until Hero is 100% off screen

import { useState, useEffect } from 'react';
import LandingHero from '../landing';
import UpcomingEventSection from '../components/UpcomingEventSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import './HomePage.css';

const HomePage = () => {
  const [isFixedBehind, setIsFixedBehind] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      // Content behind remains completely fixed at top: 0 until Hero is 100% off screen
      if (window.scrollY < heroHeight) {
        setIsFixedBehind(true);
      } else {
        setIsFixedBehind(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <main className="home-main-wrapper">
        {/* Elevated Top Sheet (Hero Section) */}
        <div className="hero-curtain-layer">
          <LandingHero />
        </div>

        {/* Revealed Background Content Layer (Stationary until Hero is gone) */}
        <div className={`curtain-reveal-background ${isFixedBehind ? 'is-fixed-behind' : 'is-relative-flow'}`}>
          <UpcomingEventSection />
        </div>

        {/* Scroll spacer track so window can scroll while Hero lifts over fixed background */}
        {isFixedBehind && <div className="curtain-scroll-spacer" aria-hidden="true" />}
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default HomePage;
