// src/pages/RegisterPage.jsx
// Event registration page

import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import RegistrationForm from '../components/RegistrationForm';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const preselectedEvent = searchParams.get('event') || '';

  const headingRef = useScrollAnimation({ y: 20, duration: 0.7 });

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '68px', minHeight: '100vh', background: 'var(--bg-primary)' }}>
        {/* Page Header */}
        <section
          style={{
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border)',
            padding: '56px 0 48px',
          }}
          aria-label="Registration header"
        >
          <div className="container-site">
            <div ref={headingRef}>
              <span className="eyebrow">Join Us</span>
              <h1
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3.25rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                  marginBottom: '12px',
                }}
              >
                Event Registration
              </h1>
              <p
                style={{
                  fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
                  color: 'var(--text-secondary)',
                  maxWidth: '540px',
                }}
              >
                Fill in your details below to secure your spot. We look forward to seeing you!
              </p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="section-pad" aria-label="Registration form">
          <div className="container-site">
            <div
              style={{
                maxWidth: '720px',
                margin: '0 auto',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: 'clamp(24px, 4vw, 48px)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <RegistrationForm preselectedEvent={preselectedEvent} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default RegisterPage;
