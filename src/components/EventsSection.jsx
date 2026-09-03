// src/components/EventsSection.jsx
// Events section with chapter-based scroll-snap narrative (horizontal on desktop, proximity on mobile)

import { useState, useRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SplitTextReveal from './SplitTextReveal';
import EventCard from './EventCard';
import { events } from '../data/events';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, ChevronLeft, ChevronRight } from 'lucide-react';

const EventsSection = () => {
  const [selectedEventIndex, setSelectedEventIndex] = useState(0);
  const trackRef = useRef(null);

  const headingRef = useScrollAnimation({ y: 24, duration: 0.7 });
  const featuredRef = useScrollAnimation({ y: 30, duration: 0.8, delay: 0.1 });
  const gridRef = useScrollAnimation({ stagger: true, staggerAmount: 0.08, delay: 0.1 });

  const activeFeaturedEvent = events[selectedEventIndex] || events[0];

  const scrollTrack = (direction) => {
    if (trackRef.current) {
      const scrollAmount = direction === 'left' ? -420 : 420;
      trackRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="events" className="section-pad" style={{ background: 'var(--bg-secondary)' }} aria-label="Events">
      <div className="container-site">
        {/* Section Heading with Live Badge */}
        <div ref={headingRef} style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
            <span className="eyebrow" style={{ marginBottom: 0 }}>Flagship &amp; Upcoming</span>
            <div className="status-live-pulse">
              <span className="pulse-dot-wrapper">
                <span className="pulse-dot-ring" />
                <span className="pulse-dot-core" />
              </span>
              <span style={{ fontSize: '0.6875rem', color: 'var(--text-secondary)' }}>Registration Live</span>
            </div>
          </div>

          <h2 className="section-heading">Our Events</h2>
          <p className="section-subheading">
            Experience our signature hands-on events — from high-stakes hackathons to in-depth technical masterclasses.
          </p>
        </div>

        {/* Featured Card Event Rotator Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '16px',
            marginBottom: '20px',
            scrollbarWidth: 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginRight: '8px', color: 'var(--text-muted)', fontSize: '0.8125rem', flexShrink: 0 }}>
            <Layers size={14} color="var(--accent-primary)" />
            <span style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Featured Showcase:</span>
          </div>

          {events.map((evt, idx) => {
            const isSelected = idx === selectedEventIndex;
            return (
              <button
                key={evt.id}
                onClick={() => setSelectedEventIndex(idx)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '24px',
                  fontSize: '0.8125rem',
                  fontWeight: isSelected ? 600 : 500,
                  color: isSelected ? '#FFFFFF' : 'var(--text-secondary)',
                  background: isSelected ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                  border: isSelected ? '1px solid var(--accent-primary)' : '1px solid var(--border)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.color = 'var(--text-primary)';
                    e.currentTarget.style.borderColor = 'var(--accent-primary)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                  }
                }}
              >
                {evt.name}
              </button>
            );
          })}
        </div>

        {/* Featured Event with Split-Text Reveal Mechanic */}
        <div ref={featuredRef} style={{ marginBottom: '64px' }}>
          <SplitTextReveal key={activeFeaturedEvent.id} event={activeFeaturedEvent} />
        </div>

        {/* Section Subheading + Chapter Track Controls */}
        <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h3
              style={{
                fontSize: '1.375rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
              }}
            >
              Event Chapters
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              Scroll horizontally through each distinct chapter of the AI CoLegion curriculum.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              onClick={() => scrollTrack('left')}
              aria-label="Previous event"
              style={{
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                width: '38px',
                height: '38px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-primary)';
                e.currentTarget.style.borderColor = 'var(--accent-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scrollTrack('right')}
              aria-label="Next event"
              style={{
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                width: '38px',
                height: '38px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-primary)';
                e.currentTarget.style.borderColor = 'var(--accent-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Chapter-based Horizontal Snap Track (Desktop: mandatory snap, Mobile: discrete stream) */}
        <div
          ref={trackRef}
          className="horizontal-snap-track mobile-chapter-stream"
          style={{ marginBottom: '40px' }}
        >
          {events.map((event) => (
            <div key={event.id} className="snap-card-chapter mobile-chapter-item">
              <EventCard event={event} />
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div style={{ textAlign: 'center', paddingTop: '16px' }}>
          <Link to="/register" className="btn btn-primary" style={{ fontSize: '0.9375rem', padding: '14px 32px' }}>
            Register for any Event
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
