// src/pages/HomePage.jsx
// Main landing page featuring the hero section

import LandingHero from '../landing';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const HomePage = () => {
  return (
    <>
      <main>
        <LandingHero />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default HomePage;
