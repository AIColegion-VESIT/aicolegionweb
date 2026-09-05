// src/pages/HomePage.jsx
// Main landing page — assembles all sections

import LandingHero from '../landing';
import AboutSection from '../components/AboutSection';
import EventsSection from '../components/EventsSection';
import WhyJoinSection from '../components/WhyJoinSection';
import TeamSection from '../components/TeamSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const HomePage = () => {
  return (
    <>
      <main>
        <LandingHero />
        <AboutSection />
        <EventsSection />
        <WhyJoinSection />
        <TeamSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default HomePage;
