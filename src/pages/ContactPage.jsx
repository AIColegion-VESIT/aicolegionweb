// src/pages/ContactPage.jsx
// Dedicated Contact Page at /contact featuring the flagship ContactSection.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect } from 'react';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#070B0D', color: '#F5F5F1', overflowX: 'hidden' }}>
      <main aria-label="Contact Page">
        <ContactSection />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default ContactPage;
