// src/pages/EventsPage.jsx
// Dedicated Events Page at /events — Circuit Folk palette

import Navbar from '../components/Navbar';
import EventsSection from '../components/EventsSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const EventsPage = () => {
  const headerRef = useScrollAnimation({ y: 20, duration: 0.7 });

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
        {/* Page Header */}
        <section
          style={{
            background: '#180B2B',
            borderBottom: '2px solid #3D1B68',
            padding: '64px 0 56px',
          }}
          aria-label="Events page header"
        >
          <div className="container-site">
            <div ref={headerRef}>
              <span className="eyebrow">Flagship &amp; Community Sessions</span>
              <h1
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                  color: 'var(--text-primary)',
                  marginBottom: '12px',
                }}
              >
                All Events &amp; Workshops
              </h1>
              <p
                style={{
                  fontFamily: 'var(--font-primary)',
                  fontSize: 'clamp(0.9375rem, 1.6vw, 1.125rem)',
                  color: 'var(--text-secondary)',
                  maxWidth: '600px',
                  lineHeight: 1.65,
                  textTransform: 'none',
                }}
              >
                Dive into hands-on hackathons, intensive bootcamps, and technical masterclasses designed to build real-world AI expertise.
              </p>
            </div>
          </div>
        </section>

        <EventsSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default EventsPage;
