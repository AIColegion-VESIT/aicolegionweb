// src/pages/EventsPage.jsx
// Dedicated Events Page at /events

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
      <main style={{ paddingTop: '68px', minHeight: '100vh', background: 'var(--bg-primary)' }}>
        {/* Page Hero / Header */}
        <section
          style={{
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border)',
            padding: '56px 0 48px',
          }}
          aria-label="Events page header"
        >
          <div className="container-site">
            <div ref={headerRef}>
              <span className="eyebrow">Flagship &amp; Community Sessions</span>
              <h1
                style={{
                  fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: 'var(--text-primary)',
                  marginBottom: '12px',
                }}
              >
                All Events &amp; Workshops
              </h1>
              <p
                style={{
                  fontSize: 'clamp(1rem, 1.6vw, 1.1875rem)',
                  color: 'var(--text-secondary)',
                  maxWidth: '600px',
                  lineHeight: 1.65,
                }}
              >
                Dive into hands-on hackathons, intensive bootcamps, and technical masterclasses designed to build real-world AI expertise.
              </p>
            </div>
          </div>
        </section>

        {/* Events Content */}
        <EventsSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default EventsPage;
