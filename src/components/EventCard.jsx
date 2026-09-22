// src/components/EventCard.jsx
// Event card with live violet pulse badge, 1.03 scale hover, contextual cursor, and direct CTAs

import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, Trophy } from 'lucide-react';

const EventCard = ({ event }) => {
  const { id, name, shortDescription, displayDate, venue, category, prizePool, image, status } = event;

  return (
    <article
      className="card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: 0,
        overflow: 'hidden',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
      }}
      aria-label={`Event: ${name}`}
    >
      {/* Image Thumbnail */}
      <div
        style={{
          position: 'relative',
          height: '240px',
          overflow: 'hidden',
          background: '#07080A',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px',
        }}
      >
        <img
          src={image}
          alt={`${name} event thumbnail`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            borderRadius: '6px',
            transition: 'transform 0.5s ease',
          }}
          loading="lazy"
        />
        {/* Dark overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(10, 10, 12, 0.4)',
          }}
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
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            background: 'rgba(19, 19, 21, 0.9)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border)',
          }}
        >
          {category}
        </span>

        {/* Live Status Pulse Badge (From Blueprint: violet pulse, not red/green) */}
        {status === 'upcoming' && (
          <div
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: 'rgba(19, 19, 21, 0.9)',
              border: '1px solid var(--border)',
              borderRadius: '20px',
              padding: '4px 10px',
            }}
          >
            <div className="status-live-pulse">
              <span className="pulse-dot-wrapper">
                <span className="pulse-dot-ring" />
                <span className="pulse-dot-core" />
              </span>
              <span style={{ fontSize: '0.6875rem', color: 'var(--text-primary)' }}>Live</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, gap: '12px' }}>
        <h3
          style={{
            fontSize: '1.125rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
          }}
        >
          {name}
        </h3>

        {/* Meta */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={13} color="var(--accent-primary)" />
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{displayDate}</span>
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
              <span style={{ fontSize: '0.8125rem', color: 'var(--accent-secondary)', fontWeight: 600 }}>
                Prize Pool: {prizePool}
              </span>
            </div>
          )}
        </div>

        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1 }}>
          {shortDescription}
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap' }}>
          <Link
            to={`/events/${id}`}
            className="btn btn-secondary"
            style={{ fontSize: '0.875rem', padding: '8px 16px', flex: '1 1 auto' }}
          >
            Details
          </Link>
          <Link
            to={`/register?event=${id}`}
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
