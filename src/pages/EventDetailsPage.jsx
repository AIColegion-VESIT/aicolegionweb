// src/pages/EventDetailsPage.jsx
// Dynamic event details page at /events/:eventId

import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, MapPin, Trophy, Users, Clock, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { getEventById } from '../data/events';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const categoryColors = {
  Hackathon: '#FF6B35',
  Workshop: '#00D4FF',
  Bootcamp: '#22C55E',
  Summit: '#A78BFA',
  Masterclass: '#F59E0B',
};

const EventDetailsPage = () => {
  const { eventId } = useParams();
  const event = getEventById(eventId);

  const headingRef = useScrollAnimation({ y: 20, duration: 0.7 });
  const detailsRef = useScrollAnimation({ stagger: true, staggerAmount: 0.1, delay: 0.1 });
  const rulesRef = useScrollAnimation({ stagger: true, staggerAmount: 0.07, delay: 0.05 });

  // 404 redirect for unknown events
  if (!event) {
    return <Navigate to="/" replace />;
  }

  const {
    name,
    tagline,
    description,
    displayDate,
    time,
    venue,
    prizePool,
    prizes,
    teamSize,
    category,
    image,
    rules,
    status,
  } = event;

  const accentColor = categoryColors[category] || '#00D4FF';

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '68px', minHeight: '100vh', background: 'var(--bg-primary)' }}>

        {/* Event Banner */}
        <div
          style={{
            position: 'relative',
            height: 'clamp(280px, 40vw, 480px)',
            overflow: 'hidden',
            background: 'var(--bg-secondary)',
          }}
        >
          <img
            src={image}
            alt={`${name} banner`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35)' }}
          />
          {/* Content overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '40px',
            }}
          >
            <div ref={headingRef} style={{ maxWidth: '800px' }}>
              {/* Back Link */}
              <Link
                to="/#events"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: 'var(--text-muted)',
                  fontSize: '0.875rem',
                  marginBottom: '16px',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                <ArrowLeft size={14} />
                All Events
              </Link>

              {/* Category + Status Badges */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.6875rem',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    background: 'rgba(10,10,15,0.8)',
                    color: accentColor,
                    border: `1px solid ${accentColor}`,
                  }}
                >
                  {category}
                </span>
                {status === 'upcoming' && (
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '0.6875rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      background: 'rgba(34,197,94,0.1)',
                      color: '#22C55E',
                      border: '1px solid rgba(34,197,94,0.3)',
                    }}
                  >
                    Registrations Open
                  </span>
                )}
              </div>

              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                  marginBottom: '8px',
                }}
              >
                {name}
              </h1>
              <p style={{ fontSize: '1.0625rem', color: 'var(--text-secondary)' }}>{tagline}</p>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="container-site" style={{ paddingTop: '56px', paddingBottom: '80px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '48px',
              alignItems: 'start',
            }}
          >
            {/* Left: Description + Rules */}
            <div>
              {/* Description */}
              <section aria-label="Event description" style={{ marginBottom: '48px' }}>
                <h2
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    color: 'var(--text-primary)',
                    marginBottom: '16px',
                  }}
                >
                  About This Event
                </h2>
                <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                  {description}
                </p>
              </section>

              {/* Rules */}
              {rules && rules.length > 0 && (
                <section aria-label="Event rules">
                  <h2
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      letterSpacing: '-0.01em',
                      color: 'var(--text-primary)',
                      marginBottom: '16px',
                    }}
                  >
                    Rules &amp; Guidelines
                  </h2>
                  <ul ref={rulesRef} style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {rules.map((rule, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px',
                          padding: '12px 16px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border)',
                          borderRadius: '8px',
                          fontSize: '0.9375rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <CheckCircle size={16} color="var(--accent-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                        {rule}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Right: Details Card + Prize Pool + CTA */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Details Card */}
              <div
                ref={detailsRef}
                className="card"
                style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}
              >
                <h2
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    color: 'var(--text-primary)',
                    marginBottom: '4px',
                    borderBottom: '1px solid var(--border)',
                    paddingBottom: '12px',
                  }}
                >
                  Event Details
                </h2>

                {[
                  { icon: Calendar, label: 'Date', value: displayDate },
                  { icon: Clock, label: 'Time', value: time },
                  { icon: MapPin, label: 'Venue', value: venue },
                  { icon: Users, label: 'Team Size', value: teamSize },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <Icon size={16} color="var(--text-muted)" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>
                        {label}
                      </p>
                      <p style={{ fontSize: '0.9375rem', color: 'var(--text-primary)' }}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Prize Pool */}
              {prizePool && prizes && (
                <div
                  className="card"
                  style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                    <Trophy size={18} color="var(--accent-secondary)" />
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      Prize Pool: <span style={{ color: 'var(--accent-secondary)' }}>{prizePool}</span>
                    </h2>
                  </div>
                  {prizes.map(({ position, amount }) => (
                    <div
                      key={position}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '10px 12px',
                        background: 'var(--bg-tertiary)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                      }}
                    >
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{position}</span>
                      <span style={{ fontSize: '0.9rem', color: 'var(--accent-secondary)', fontWeight: 700 }}>{amount}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Register CTA */}
              <Link
                to={`/register?event=${eventId}`}
                className="btn btn-primary"
                style={{ fontSize: '1rem', padding: '15px 32px', justifyContent: 'center' }}
              >
                Register for This Event
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default EventDetailsPage;
