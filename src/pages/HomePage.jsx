// src/pages/HomePage.jsx
// Main landing page featuring the hero section and upcoming event section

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
