// src/components/EventsSection.jsx
// Events section with featured split-text reveal card + rotating event selector + full events grid

import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SplitTextReveal from './SplitTextReveal';
import EventCard from './EventCard';
import { events } from '../data/events';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';

const EventsSection = () => {
  const [selectedEventIndex, setSelectedEventIndex] = useState(0);

  const headingRef = useScrollAnimation({ y: 24, duration: 0.7 });
  const featuredRef = useScrollAnimation({ y: 30, duration: 0.8, delay: 0.1 });
  const gridRef = useScrollAnimation({ stagger: true, staggerAmount: 0.08, delay: 0.1 });

  const activeFeaturedEvent = events[selectedEventIndex] || events[0];

  return (
    <section id="events" className="section-pad" style={{ background: 'var(--bg-secondary)' }} aria-label="Events">
      <div className="container-site">
        {/* Section Heading */}
        <div ref={headingRef} style={{ marginBottom: '40px' }}>
          <span className="eyebrow">Flagship &amp; Upcoming</span>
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
                  color: isSelected ? 'var(--bg-primary)' : 'var(--text-secondary)',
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

        {/* Section Subheading for All Events */}
        <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h3
              style={{
                fontSize: '1.375rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
              }}
            >
              All Events &amp; Workshops
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              Browse the complete lineup of sessions conducted by AI CoLegion.
            </p>
          </div>

          <Link to="/register" className="btn btn-secondary" style={{ fontSize: '0.875rem', padding: '8px 18px' }}>
            Register for any event
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Events Grid */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
