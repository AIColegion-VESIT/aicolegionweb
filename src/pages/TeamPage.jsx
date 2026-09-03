// src/pages/TeamPage.jsx
// Dedicated Team Page at /team

import Navbar from '../components/Navbar';
import TeamSection from '../components/TeamSection';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const TeamPage = () => {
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
          aria-label="Team page header"
        >
          <div className="container-site">
            <div ref={headerRef}>
              <span className="eyebrow">Council Leadership &amp; Core</span>
              <h1
                style={{
                  fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: 'var(--text-primary)',
                  marginBottom: '12px',
                }}
              >
                Meet the AI CoLegion Team
              </h1>
              <p
                style={{
                  fontSize: 'clamp(1rem, 1.6vw, 1.1875rem)',
                  color: 'var(--text-secondary)',
                  maxWidth: '620px',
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
    </>
  );
};

export default TeamPage;
