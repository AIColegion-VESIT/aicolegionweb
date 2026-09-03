// src/components/EventsSection.jsx
// Circuit Folk Events — three distinct folk-tech event cards matching the design reference

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// ── Folk event card data
const folkEvents = [
  {
    id: 'mind-mesh',
    number: '01',
    tag: 'Workshop',
    tagDot: '#B23A18',
    category: 'RAG',
    bg: '#180B2B',
    border: '#3D1B68',
    hoverBorder: '#E0901C',
    titleColor: '#F7EAD2',
    descColor: 'rgba(229,216,192,0.8)',
    footerColor: '#E0901C',
    name: 'Mind Mesh',
    description: 'Agentic RAG workshop on embeddings, vector DBs, and AI agents.',
    footerLeft: 'Hands-on Sessions',
    footerRight: '◈ Completed',
    Icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E0901C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M3 12h18M6 6l12 12M6 18L18 6" />
        <circle cx="12" cy="12" r="3" fill="#E0901C" />
      </svg>
    ),
  },
  {
    id: 'hack-ai-thon-3',
    number: '02',
    tag: 'Hackathon',
    tagDot: '#E0901C',
    category: 'BUILD',
    bg: '#B23A18',
    border: 'rgba(224,144,28,0.5)',
    hoverBorder: '#F7EAD2',
    titleColor: '#F7EAD2',
    descColor: 'rgba(247,234,210,0.9)',
    footerColor: '#F7EAD2',
    name: 'HACK-AI-THON 3',
    description: 'AI/ML hackathon with real-time avatar and ERP-integrated bot challenges.',
    footerLeft: 'Competitive Track',
    footerRight: '◈ Annual Flagship',
    Icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F7EAD2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="12" y1="2" x2="12" y2="22" stroke="#E0901C" />
      </svg>
    ),
  },
  {
    id: 'winter-school',
    number: '03',
    tag: 'Bootcamp',
    tagDot: '#180B2B',
    category: 'MATH',
    bg: '#1F0D38',
    border: '#3D1B68',
    hoverBorder: '#E0901C',
    titleColor: '#F7EAD2',
    descColor: 'rgba(229,216,192,0.8)',
    footerColor: '#E0901C',
    name: 'Winter School',
    description: 'Two-day ML workshop covering regression, classification, and clustering.',
    footerLeft: 'Foundations & Math',
    footerRight: '◈ Certified',
    Icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E0901C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <path d="M9 7h6M9 11h6" stroke="#B23A18" />
      </svg>
    ),
  },
];

const FolkEventCard = ({ event }) => {
  const { Icon } = event;
  return (
    <div
      style={{
        background: event.bg,
        border: `2px solid ${event.border}`,
        borderRadius: '20px',
        padding: '28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'transform 0.2s ease, border-color 0.2s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.borderColor = event.hoverBorder;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = event.border;
      }}
    >
      {/* Tag row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.625rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            background: '#0E071A',
            color: '#F7EAD2',
            padding: '4px 12px',
            borderRadius: '999px',
            border: '1px solid rgba(224,144,28,0.5)',
          }}
        >
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: event.tagDot, flexShrink: 0 }} />
          {event.tag}
        </span>
        <span style={{ fontFamily: 'var(--font-primary)', fontWeight: 700, fontSize: '0.875rem', color: event.footerColor }}>
          {event.number} / {event.category}
        </span>
      </div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        {/* Icon box */}
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: '#0E071A',
            border: `2px solid ${event.footerColor}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
          }}
        >
          <Icon />
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 800,
            fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
            color: event.titleColor,
            marginBottom: '12px',
            letterSpacing: '0.02em',
            textTransform: 'none',
          }}
        >
          {event.name}
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: '0.9rem',
            color: event.descColor,
            lineHeight: 1.65,
            marginBottom: '24px',
            textTransform: 'none',
            fontWeight: 500,
          }}
        >
          {event.description}
        </p>
      </div>

      {/* Footer strip */}
      <div
        style={{
          paddingTop: '16px',
          borderTop: '2px dotted rgba(229,216,192,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.6875rem',
          fontWeight: 700,
          color: event.footerColor,
        }}
      >
        <span>{event.footerLeft}</span>
        <span>{event.footerRight}</span>
      </div>
    </div>
  );
};

const EventsSection = () => {
  const headingRef = useScrollAnimation({ y: 24, duration: 0.7 });
  const gridRef = useScrollAnimation({ stagger: true, staggerAmount: 0.1, delay: 0.1 });

  return (
    <>
      {/* Folk Divider */}
      <div className="folk-divider">
        <div className="folk-divider-pill">
          <span style={{ color: '#B23A18', fontSize: '1.1rem' }}>❁</span>
          RECENT WORK
          <span style={{ color: '#B23A18', fontSize: '1.1rem' }}>❁</span>
        </div>
      </div>

      <section
        id="events"
        className="section-pad"
        style={{ background: 'var(--bg-primary)' }}
        aria-label="Events"
      >
        <div className="container-site">
          {/* Section header */}
          <div
            ref={headingRef}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              marginBottom: '48px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#E0901C',
                    display: 'block',
                    marginBottom: '4px',
                  }}
                >
                  Curated Cohorts
                </span>
                <h2 className="section-heading" style={{ marginBottom: 0 }}>
                  Recent Events
                </h2>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}
              >
                3 Flagship Programs • Spring 2026
              </div>
            </div>
          </div>

          {/* 3 Folk Cards Grid */}
          <div
            ref={gridRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '32px',
              marginBottom: '48px',
            }}
          >
            {folkEvents.map((event) => (
              <FolkEventCard key={event.id} event={event} />
            ))}
          </div>

          {/* View all link */}
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <Link
              to="/events"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '0.875rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#E0901C',
                borderBottom: '2px solid #E0901C',
                paddingBottom: '4px',
                transition: 'color 0.2s ease',
                minHeight: '44px',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#F7EAD2')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#E0901C')}
            >
              View All Events &amp; Archive
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default EventsSection;
