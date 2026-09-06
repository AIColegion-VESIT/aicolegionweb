// src/pages/HomePage.jsx
// Main landing page featuring LandingHero, UpcomingEventSection, and Footer in clean document flow

import LandingHero from '../landing';
import UpcomingEventSection from '../components/UpcomingEventSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const HomePage = () => {
  return (
    <>
      <main>
        <LandingHero />
        <UpcomingEventSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default HomePage;
