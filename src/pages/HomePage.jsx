// src/pages/HomePage.jsx
// Main landing page featuring the Hero with Curved Curtain Reveal to Upcoming Events

import LandingHero from '../landing';
import UpcomingEventSection from '../components/UpcomingEventSection';
import CurtainRevealWrapper from '../components/CurtainRevealWrapper';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const HomePage = () => {
  return (
    <>
      <main>
        <CurtainRevealWrapper
          heroComponent={<LandingHero />}
          upcomingEventsComponent={<UpcomingEventSection />}
        />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default HomePage;
