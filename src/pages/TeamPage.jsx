// src/pages/TeamPage.jsx
// Dedicated Team & Council Page at /council and /team

import Navbar from '../landing/Navbar';
import TeamSection from '../components/TeamSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';

const TeamPage = () => {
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
          aria-label="Team page header"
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
                <Users size={14} /> Council Leadership &amp; Core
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
                Meet the AI CoLegion Council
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
                The council leaders, technical mentors, and organizers driving artificial intelligence initiatives, hackathons, and research at VESIT.
              </p>
            </div>
          </div>
        </section>

        {/* Team Grid Section */}
        <TeamSection />

        {/* Join the Council Banner */}
        <section
          className="section-pad"
          style={{
            background: 'var(--bg-primary)',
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
              Want to Join the Council?
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: 1.6 }}>
              Council recruitment drives take place each semester for technical, marketing, operations, and design teams. Stay active in our events to get noticed!
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary" style={{ fontSize: '1rem', padding: '14px 32px' }}>
                Register for Next Event
                <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn btn-secondary" style={{ fontSize: '1rem', padding: '14px 32px' }}>
                Learn About Our Council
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

export default TeamPage;
