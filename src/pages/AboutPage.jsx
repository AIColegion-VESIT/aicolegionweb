// src/pages/AboutPage.jsx
// Dedicated About Page at /about

import Navbar from '../landing/Navbar';
import AboutSection from '../components/AboutSection';
import WhyJoinSection from '../components/WhyJoinSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Cpu, Award, Users } from 'lucide-react';

const AboutPage = () => {
  const headerRef = useScrollAnimation({ y: 20, duration: 0.7 });

  return (
    <div style={{ minHeight: '100vh', background: '#07050d', color: '#ffffff', overflowX: 'hidden' }}>
      {/* Top Floating Navbar */}
      <header style={{ position: 'sticky', top: '12px', zIndex: 100 }}>
        <Navbar />
      </header>

      <main style={{ paddingBottom: '40px' }}>
        {/* Page Hero / Header */}
        <section
          style={{
            position: 'relative',
            padding: '60px 20px 48px',
            textAlign: 'center',
            background: 'radial-gradient(circle at 50% 20%, rgba(168, 85, 247, 0.18) 0%, transparent 70%)',
          }}
          aria-label="About page header"
        >
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <div ref={headerRef}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 16px',
                  borderRadius: '9999px',
                  background: 'rgba(168, 85, 247, 0.12)',
                  border: '1px solid rgba(168, 85, 247, 0.3)',
                  color: '#c084fc',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}
              >
                <Sparkles size={14} /> The Council &amp; Mission
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                  background: 'linear-gradient(135deg, #ffffff 0%, #d8b4fe 50%, #38bdf8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: '16px',
                }}
              >
                About AI CoLegion
              </h1>

              <p
                style={{
                  fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
                  color: '#94a3b8',
                  maxWidth: '680px',
                  margin: '0 auto',
                  lineHeight: 1.65,
                }}
              >
                The official Artificial Intelligence Council of Vivekanand Education Society&apos;s Institute of Technology (VESIT), Mumbai. Building, learning, and pioneering real-world AI applications together.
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
    </div>
  );
};

export default AboutPage;
