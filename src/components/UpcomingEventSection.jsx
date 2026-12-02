// src/components/UpcomingEventSection.jsx
// Production-ready Perfectly Balanced Upcoming Event Section
// Top Row: Primary Details (Left) + Poster Showcase (Right)
// Bottom Row: Context Header + 3-Column Pillars Grid + Centered Tagline
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { upcomingEvent as defaultEvent } from '../data/upcomingEventData';
import './UpcomingEventSection.css';

// ── Minimal SVGs ─────────────────────────────────────────────────────────────
const CalendarIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ClockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const LocationPinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ue-btn-arrow" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const CpuIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
    <rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="4" />
    <line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" />
    <line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" />
    <line x1="20" y1="15" x2="23" y2="15" />
    <line x1="1" y1="9" x2="4" y2="9" />
    <line x1="1" y1="15" x2="4" y2="15" />
  </svg>
);

const UsersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const SparklesIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
  </svg>
);

// ── Independent Poster Component ───────────────────────────────────────────
const EventPoster = ({ event }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="ue-poster-card" aria-label={`Poster for ${event.title}`}>
      {!imgError && event.posterImage ? (
        <img
          src={event.posterImage}
          alt={`${event.title} Event Poster`}
          className="ue-poster-img"
          onError={() => setImgError(true)}
          loading="lazy"
        />
      ) : (
        <div className="ue-poster-fallback">
          <img src="/logo.png" alt="AI CoLegion Logo" className="ft-fallback-logo" width="256" height="256" />
          <h3 className="ft-fallback-title">{event.title}</h3>
          <span className="ft-fallback-tagline">{event.tagline || 'AI CoLegion Event'}</span>
        </div>
      )}
    </div>
  );
};

// ── Main UpcomingEventSection Component (Symmetrical Layout) ─────────────────
const UpcomingEventSection = ({ event = defaultEvent }) => {
  if (!event || event.status === 'passed') {
    return (
      <section className="ue-section" aria-label="Upcoming Event Section">
        <div className="ue-container">
          <div className="ue-empty-card">
            <h2 className="ue-empty-title">NO UPCOMING EVENTS</h2>
            <p className="ue-empty-text">
              We&apos;re currently preparing something new. Check back soon for our next flagship launch.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const isRegistrationClosed = event.status === 'closed';

  return (
    <section className="ue-section" aria-label="Upcoming Event Section">

      {/* Ambient background glow */}
      <div className="ue-bg-ambient" aria-hidden="true" />

      <div className="ue-container">

        {/* ════════════════════════════════════════════════════════════════
            TOP SHOWCASE BLOCK: Primary Details (Left) + Poster Card (Right)
            Matched 1:1 in visual height & balance
           ════════════════════════════════════════════════════════════════ */}
        <div className="ue-top-showcase">

          {/* Left Primary Details */}
          <div className="ue-showcase-details">

            {/* Eyebrow */}
            <div className="ue-eyebrow-group">
              <span className="ue-eyebrow-text">
                {isRegistrationClosed ? 'REGISTRATION CLOSED' : event.eyebrow || 'UPCOMING EVENT'}
              </span>
              <span className="ue-eyebrow-line" aria-hidden="true" />
            </div>

            {/* Editorial Headline */}
            <h2 className="ue-headline">
              <span className="ue-headline-part">{event.headlineLine1 || 'IDEAS MEET'}</span>
              <span className="ue-headline-accent">{event.headlineLine2 || 'OPPORTUNITIES.'}</span>
            </h2>

            {/* Description */}
            <p className="ue-description">
              {event.description}
            </p>

            {/* Metadata Stack */}
            <div className="ue-meta-stack">
              {event.dateDisplay && (
                <div className="ue-meta-item">
                  <div className="ue-meta-icon"><CalendarIcon /></div>
                  <span className="ue-meta-text">{event.dateDisplay}</span>
                  {event.dayDisplay && <span className="ue-meta-sub">({event.dayDisplay})</span>}
                </div>
              )}

              {event.timeDisplay && (
                <div className="ue-meta-item">
                  <div className="ue-meta-icon"><ClockIcon /></div>
                  <span className="ue-meta-text">{event.timeDisplay}</span>
                </div>
              )}

              {event.venueDisplay && (
                <div className="ue-meta-item">
                  <div className="ue-meta-icon"><LocationPinIcon /></div>
                  <span className="ue-meta-text">{event.venueDisplay}</span>
                </div>
              )}
            </div>

            {/* CTAs */}
            {(isRegistrationClosed || event.registrationUrl || event.detailsUrl) && (
              <div className="ue-actions-row">
                {isRegistrationClosed ? (
                  <button type="button" className="ue-btn-primary ue-btn-disabled" disabled>
                    <span>REGISTRATION CLOSED</span>
                  </button>
                ) : event.registrationUrl ? (
                  event.registrationUrl.startsWith('http') ? (
                    <a
                      href={event.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ue-btn-primary"
                    >
                      <span>REGISTER NOW</span>
                      <ArrowRightIcon />
                    </a>
                  ) : (
                    <Link to={event.registrationUrl} className="ue-btn-primary">
                      <span>REGISTER NOW</span>
                      <ArrowRightIcon />
                    </Link>
                  )
                ) : null}

                {event.detailsUrl && (
                  <Link to={event.detailsUrl} className="ue-btn-secondary">
                    VIEW DETAILS
                  </Link>
                )}
              </div>
            )}

          </div>

          {/* Right Poster Card */}
          <div className="ue-showcase-poster">
            <EventPoster event={event} />
          </div>

        </div>

        {/* ════════════════════════════════════════════════════════════════
            BOTTOM FEATURE BLOCK: Context & 3-Column Pillars Grid
            Spans full width for 100% horizontal & vertical symmetry
           ════════════════════════════════════════════════════════════════ */}
        <div className="ue-bottom-features">
          
          {/* Section Divider Line */}
          <div className="ue-full-divider" aria-hidden="true" />

          {/* Context Header */}
          <div className="ue-context-header">
            <h3 className="ue-context-heading">
              {event.contextHeadingLine1 || 'A DAY FOR'} {event.contextHeadingLine2 || 'BUILDERS, THINKERS'} {event.contextHeadingLine3 || 'AND DOERS.'}
            </h3>
            <p className="ue-context-desc">
              {event.contextDescription}
            </p>
          </div>

          {/* 3-Column Pillars Grid */}
          <div className="ue-pillars-grid">
            {event.pillars?.map((pillar) => (
              <div key={pillar.key || pillar.label} className="ue-pillar-card">
                <div className="ue-pillar-icon">
                  {pillar.key === 'tech' ? <CpuIcon /> : pillar.key === 'community' ? <UsersIcon /> : <SparklesIcon />}
                </div>
                <div className="ue-pillar-content">
                  <span className="ue-pillar-label">{pillar.label}</span>
                  <span className="ue-pillar-desc">{pillar.desc}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Centered Closing Micro-Tagline */}
          <div className="ue-closing-tagline">
            <span>{event.closingTagline1 || 'SAME MINDS.'} &bull; {event.closingTagline2 || 'A BRIGHTER TOMORROW.'}</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default UpcomingEventSection;
