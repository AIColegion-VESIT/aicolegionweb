// src/pages/AboutPage.jsx
// Dedicated About Page at /about

import Navbar from '../components/Navbar';
import AboutSection from '../components/AboutSection';
import WhyJoinSection from '../components/WhyJoinSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const AboutPage = () => {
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
          aria-label="About page header"
        >
          <div className="container-site">
            <div ref={headerRef}>
              <span className="eyebrow">The Council &amp; Mission</span>
              <h1
                style={{
                  fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: 'var(--text-primary)',
                  marginBottom: '12px',
                }}
              >
                About AI CoLegion
              </h1>
              <p
                style={{
                  fontSize: 'clamp(1rem, 1.6vw, 1.1875rem)',
                  color: 'var(--text-secondary)',
                  maxWidth: '620px',
                  lineHeight: 1.65,
                }}
              >
                The official Artificial Intelligence Council of Vivekanand Education Society&apos;s Institute of Technology (VESIT), Mumbai.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Stats Section */}
        <AboutSection />

        {/* Why Join Section */}
        <WhyJoinSection />

        {/* Call to Action Bar */}
        <section
          className="section-pad"
          style={{
            background: 'var(--bg-secondary)',
            borderTop: '1px solid var(--border)',
            textAlign: 'center',
          }}
        >
          <div className="container-site" style={{ maxWidth: '640px' }}>
            <h2
              style={{
                fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                marginBottom: '14px',
              }}
            >
              Ready to Shape the Future?
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: 1.6 }}>
              Join our community of student researchers, competitive coders, and AI enthusiasts. Attend an upcoming workshop or register for our next flagship hackathon.
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary" style={{ fontSize: '1rem', padding: '14px 32px' }}>
                Register for an Event
                <ArrowRight size={18} />
              </Link>
              <Link to="/events" className="btn btn-secondary" style={{ fontSize: '1rem', padding: '14px 32px' }}>
                Explore Events
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default AboutPage;
