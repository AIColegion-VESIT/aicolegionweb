// src/components/EventCard.jsx
// Standard event card with image, date, description, and CTA

import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, Trophy } from 'lucide-react';

const categoryColors = {
  Hackathon: '#FF6B35',
  Workshop: '#00D4FF',
  Bootcamp: '#22C55E',
  Summit: '#A78BFA',
  Masterclass: '#F59E0B',
};

const EventCard = ({ event }) => {
  const { id, name, shortDescription, displayDate, venue, category, prizePool, image, status } = event;
  const accentColor = categoryColors[category] || '#00D4FF';

  return (
    <article
      className="card"
      style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: 0, overflow: 'hidden' }}
      aria-label={`Event: ${name}`}
    >
      {/* Image */}
      <div
        style={{
          position: 'relative',
          height: '180px',
          overflow: 'hidden',
          background: 'var(--bg-tertiary)',
        }}
      >
        <img
          src={image}
          alt={`${name} event thumbnail`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          loading="lazy"
        />
        {/* Category badge */}
        <span
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '0.6875rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            background: 'var(--bg-primary)',
            color: accentColor,
            border: `1px solid ${accentColor}`,
          }}
        >
          {category}
        </span>
        {/* Status badge */}
        {status === 'upcoming' && (
          <span
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              padding: '4px 10px',
              borderRadius: '20px',
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              background: 'rgba(34, 197, 94, 0.12)',
              color: '#22C55E',
              border: '1px solid rgba(34, 197, 94, 0.3)',
            }}
          >
            Upcoming
          </span>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, gap: '12px' }}>
        <h3
          style={{
            fontSize: '1.0625rem',
            fontWeight: 700,
            letterSpacing: '-0.01em',
            color: 'var(--text-primary)',
          }}
        >
          {name}
        </h3>

        {/* Meta */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={13} color="var(--text-muted)" />
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{displayDate}</span>
          </div>
          {venue && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={13} color="var(--text-muted)" />
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{venue}</span>
            </div>
          )}
          {prizePool && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Trophy size={13} color="var(--accent-secondary)" />
              <span style={{ fontSize: '0.8125rem', color: 'var(--accent-secondary)', fontWeight: 500 }}>
                Prize Pool: {prizePool}
              </span>
            </div>
          )}
        </div>

        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6, flex: 1 }}>
          {shortDescription}
        </p>

        {/* CTA */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '8px', flexWrap: 'wrap' }}>
          <Link
            to={`/events/${id}`}
            className="btn btn-secondary"
            style={{ fontSize: '0.875rem', padding: '8px 16px', flex: '1 1 auto' }}
          >
            View Details
          </Link>
          <Link
            to="/register"
            className="btn btn-primary"
            style={{ fontSize: '0.875rem', padding: '8px 16px', flex: '1 1 auto' }}
          >
            Register
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default EventCard;
