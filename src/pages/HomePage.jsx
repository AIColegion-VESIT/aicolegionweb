// src/pages/HomePage.jsx
// Main landing page with standard vertical scrolling flow

import LandingHero from '../landing';
import UpcomingEventSection from '../components/UpcomingEventSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import './HomePage.css';

const HomePage = () => {
  return (
    <>
      <main className="home-main-wrapper">
        <LandingHero />
        <UpcomingEventSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default HomePage;

