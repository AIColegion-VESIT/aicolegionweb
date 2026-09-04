// src/pages/MindMeshDetailPage.jsx
// Viewport-fitted 3-column Mind Mesh event detail page
// Fits entirely within the viewport — no scrolling required

import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';
import {
  ArrowRight, Calendar, Laptop, Users, Database,
  FileText, ExternalLink, ChevronLeft, ChevronRight,
  ArrowLeft, ImageIcon,
} from 'lucide-react';

// ─── Glassmorphism card ───────────────────────────────────────────────────────
const Glass = ({ children, style = {}, ...rest }) => (
  <div
    style={{
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.08)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      borderRadius: '14px',
      ...style,
    }}
    {...rest}
  >
    {children}
  </div>
);

// ─── Safe image with fallback ─────────────────────────────────────────────────
const SafeImg = ({ src, fallback, alt, style }) => {
  const [s, setS] = useState(src);
  useEffect(() => setS(src), [src]);
  return <img src={s} alt={alt} style={style} onError={() => fallback && setS(fallback)} />;
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: Laptop,   label: 'Hands-on Learning',      color: '#00E5FF', bg: 'rgba(0,229,255,0.10)' },
  { icon: Users,    label: 'AI Agents & RAG',         color: '#A855F7', bg: 'rgba(168,85,247,0.10)' },
  { icon: Database, label: 'Real-world Projects',     color: '#22D3EE', bg: 'rgba(34,211,238,0.10)' },
  { icon: FileText, label: 'PDF Loaders & Retrieval', color: '#818CF8', bg: 'rgba(129,140,248,0.10)' },
];

const STATS = [
  { icon: Users,       value: '215+',   label: 'Participants' },
  { icon: Calendar,    value: '2 Days', label: 'Duration' },
  { icon: ExternalLink,value: 'Online', label: 'Mode' },
];

const IMAGES = [
  { url: '/events/mind-mesh-poster.png', fallback: 'https://images.unsplash.com/photo-1677442136019-21780ecad979?w=1200&auto=format&fit=crop&q=80', alt: 'Mind Mesh Poster',      caption: 'Official Poster' },
  { url: '/events/mind-mesh-photo.png',  fallback: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&auto=format&fit=crop&q=80', alt: 'Live Session',         caption: 'Live Session' },
];

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function MindMeshDetailPage() {
  const [idx, setIdx] = useState(0);
  const fadeRef = useRef(null);
  const total = IMAGES.length;

  const go = (next) => {
    if (fadeRef.current) fadeRef.current.style.opacity = '0';
    setTimeout(() => {
      setIdx((next + total) % total);
      if (fadeRef.current) fadeRef.current.style.opacity = '1';
    }, 200);
  };

  useEffect(() => {
    const k = (e) => {
      if (e.key === 'ArrowLeft')  go(idx - 1);
      if (e.key === 'ArrowRight') go(idx + 1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [idx]);

  const cur = IMAGES[idx];

  return (
    <>
      <Navbar />

      {/* ── Full viewport page ───────────────────────────────────────── */}
      <div
        style={{
          height: 'calc(100vh - 80px)',
          background: '#0B0F1A',
          color: '#E2E8F0',
          fontFamily: "'Inter', 'Outfit', sans-serif",
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Fixed high-visibility background image (60% opacity) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/events-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 0.60,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Gradient blobs */}
        <div aria-hidden="true" style={{ pointerEvents: 'none', position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-100px', right: '-140px', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,255,0.11) 0%, transparent 70%)', filter: 'blur(50px)' }} />
          <div style={{ position: 'absolute', bottom: '-120px', left: '-160px', width: '520px', height: '520px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.10) 0%, transparent 70%)', filter: 'blur(55px)' }} />
        </div>

        {/* ── 3-column grid ────────────────────────────────────────────── */}
        <div
          style={{
            position: 'relative', zIndex: 1,
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr 48px 1fr',
            maxWidth: '1320px',
            width: '100%',
            margin: '0 auto',
            padding: '24px 32px',
            gap: 0,
            alignItems: 'center',
            boxSizing: 'border-box',
          }}
        >

          {/* ══════════════════ LEFT ══════════════════ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingRight: '24px' }}>

            {/* Date row (Removed 'All Events' and 'Add Events Type' buttons) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 14px', borderRadius: '8px', border: '1.5px solid rgba(0,229,255,0.4)', background: 'rgba(0,229,255,0.06)', fontSize: '0.75rem', fontWeight: 600, color: '#00E5FF' }}>
                <Calendar size={12} color="#00E5FF" />
                20th &amp; 21st August 2025
              </div>
            </div>

            {/* Title */}
            <div>
              <h1 style={{
                fontSize: 'clamp(2.5rem, 4.2vw, 3.8rem)',
                fontFamily: '"Pacifico", "Yellowtail", "Damion", cursive',
                fontWeight: 400,
                letterSpacing: '0.01em',
                lineHeight: 1.15,
                margin: 0,
                color: '#FFFFFF',
              }}>
                Mind Mesh
              </h1>
              <p style={{ marginTop: '8px', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.22em', color: 'rgba(148,163,184,0.62)', textTransform: 'uppercase' }}>
                AI MEMORY ENGINE WORKSHOP
              </p>
            </div>

            {/* Description */}
            <p style={{ fontSize: '0.84375rem', color: '#94A3B8', lineHeight: 1.65, maxWidth: '460px', margin: 0 }}>
              A hands-on workshop on Agentic RAG — participants explored embeddings, vector DBs, and built real-world projects with PDF loaders, retrievers, and collaborative AI agents.
            </p>

            {/* Feature cards 2×2 (Higher visibility / opacity) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {FEATURES.map(({ icon: Icon, label, color, bg }) => (
                <div
                  key={label}
                  style={{
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '11px',
                    borderRadius: '12px',
                    background: 'rgba(15, 23, 42, 0.80)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    cursor: 'default',
                    transition: 'background 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(30, 41, 59, 0.90)'; e.currentTarget.style.borderColor = color; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(15, 23, 42, 0.80)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)'; }}
                >
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: bg, border: `1px solid ${color}33` }}>
                    <Icon size={16} color={color} />
                  </div>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#F1F5F9', lineHeight: 1.3 }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Stats bar (Higher visibility / opacity) */}
            <div
              style={{
                padding: '15px 22px',
                borderRadius: '13px',
                background: 'rgba(15, 23, 42, 0.84)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {STATS.map(({ icon: Icon, value, label }, i) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, borderRight: i < 2 ? '1px solid rgba(255,255,255,0.10)' : 'none', paddingRight: i < 2 ? '16px' : 0, paddingLeft: i > 0 ? '16px' : 0 }}>
                    <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: 'rgba(0,229,255,0.12)', border: '1px solid rgba(0,229,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={14} color="#00E5FF" />
                    </div>
                    <div>
                      <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>{value}</p>
                      <p style={{ fontSize: '0.62rem', color: '#94A3B8', margin: 0, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs (No glowing effect, simple normal button with clean hover overlay) */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="#"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 24px',
                  borderRadius: '999px',
                  background: '#00E5FF',
                  color: '#0B0F1A',
                  fontWeight: 700,
                  fontSize: '0.8125rem',
                  textDecoration: 'none',
                  letterSpacing: '0.02em',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#38BDF8'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#00E5FF'; }}
              >
                View Gallery <ArrowRight size={14} />
              </a>
              <button
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 22px',
                  borderRadius: '11px',
                  background: 'rgba(15, 23, 42, 0.80)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  color: '#F1F5F9',
                  fontWeight: 600,
                  fontSize: '0.8125rem',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease, border-color 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(15, 23, 42, 0.80)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.18)'; }}
              >
                <FileText size={14} /> Event Resources
              </button>
            </div>
          </div>

          {/* ══════════════════ CENTER spine (Concise, minimal space) ══════════════════ */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'center', position: 'relative' }}>
            <div aria-hidden="true" style={{ position: 'absolute', top: 0, bottom: 0, width: '2px', background: 'rgba(0,229,255,0.28)', zIndex: 0 }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', position: 'relative', zIndex: 1 }}>
              <span style={{ fontSize: '0.55rem', fontWeight: 800, letterSpacing: '0.12em', color: 'rgba(0,229,255,0.85)', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.3, whiteSpace: 'nowrap' }}>
                AUG · 2025
              </span>
              <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#00E5FF', boxShadow: '0 0 0 3px rgba(0,229,255,0.20), 0 0 18px rgba(0,229,255,0.80)', flexShrink: 0, position: 'relative' }}>
                <div className="mm-pulse" style={{ position: 'absolute', inset: '-5px', borderRadius: '50%', border: '1.5px solid rgba(0,229,255,0.40)' }} />
              </div>
            </div>
          </div>

          {/* ══════════════════ RIGHT ══════════════════ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingLeft: '24px' }}>

            {/* Carousel card */}
            <Glass style={{ padding: '16px', borderRadius: '18px', border: '1px solid rgba(255,255,255,0.09)' }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <ImageIcon size={13} color="#00E5FF" />
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#CBD5E1', letterSpacing: '0.04em' }}>Event Highlight</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 600 }}>{idx + 1} / {total}</span>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <button
                      onClick={() => go(idx - 1)} aria-label="Prev"
                      style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#94A3B8', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,229,255,0.14)'; e.currentTarget.style.color = '#00E5FF'; e.currentTarget.style.borderColor = 'rgba(0,229,255,0.35)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                    ><ChevronLeft size={13} /></button>
                    <button
                      onClick={() => go(idx + 1)} aria-label="Next"
                      style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(0,229,255,0.11)', border: '1px solid rgba(0,229,255,0.32)', color: '#00E5FF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 9px rgba(0,229,255,0.22)', transition: 'all 0.2s' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,229,255,0.22)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(0,229,255,0.42)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,229,255,0.11)'; e.currentTarget.style.boxShadow = '0 0 9px rgba(0,229,255,0.22)'; }}
                    ><ChevronRight size={13} /></button>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div ref={fadeRef} style={{ borderRadius: '12px', overflow: 'hidden', position: 'relative', aspectRatio: '16 / 9', background: '#0F1520', transition: 'opacity 0.2s ease' }}>
                <SafeImg src={cur.url} fallback={cur.fallback} alt={cur.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(11,15,26,0.85), transparent)', padding: '16px 13px 9px' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'rgba(226,232,240,0.72)', letterSpacing: '0.04em' }}>{cur.caption}</span>
                </div>
              </div>

              {/* Dot indicators */}
              <div style={{ display: 'flex', gap: '5px', justifyContent: 'center', marginTop: '11px' }}>
                {IMAGES.map((_, i) => (
                  <button key={i} onClick={() => go(i)} aria-label={`Image ${i+1}`}
                    style={{ width: i === idx ? '20px' : '6px', height: '6px', borderRadius: '999px', background: i === idx ? '#00E5FF' : 'rgba(255,255,255,0.18)', border: 'none', cursor: 'pointer', padding: 0, transition: 'width 0.3s ease, background 0.3s ease', boxShadow: i === idx ? '0 0 7px rgba(0,229,255,0.55)' : 'none' }}
                  />
                ))}
              </div>
            </Glass>

            {/* Quote card */}
            <Glass style={{ padding: '20px 22px 16px', borderRadius: '14px', border: '1px solid rgba(168,85,247,0.15)', background: 'rgba(168,85,247,0.04)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ fontSize: '5.5rem', lineHeight: 0.65, fontWeight: 900, color: 'rgba(168,85,247,0.36)', fontFamily: 'Georgia, serif', position: 'absolute', top: '6px', left: '12px', userSelect: 'none', pointerEvents: 'none' }}>"</div>
              <p style={{ fontSize: '0.875rem', fontStyle: 'italic', color: '#CBD5E1', lineHeight: 1.65, margin: '22px 0 14px', position: 'relative', zIndex: 1 }}>
                From documents to intelligent conversations — building memory for AI.
              </p>
              <p style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(148,163,184,0.55)', textAlign: 'right', letterSpacing: '0.06em', margin: 0, position: 'relative', zIndex: 1 }}>
                — AI Colegion Events '25
              </p>
            </Glass>
          </div>
        </div>
      </div>

      {/* Pulse animation */}
      <style>{`
        @keyframes mm-pulse {
          0%   { transform: scale(1);   opacity: 0.6; }
          70%  { transform: scale(2.1); opacity: 0; }
          100% { transform: scale(2.1); opacity: 0; }
        }
        .mm-pulse { animation: mm-pulse 2.5s ease-out infinite; }

        @media (max-width: 860px) {
          .mm-grid-root { grid-template-columns: 1fr !important; overflow-y: auto !important; height: auto !important; }
          .mm-grid-root > *:nth-child(2) { display: none !important; }
          .mm-grid-root > *:nth-child(1),
          .mm-grid-root > *:nth-child(3) { padding: 0 !important; }
        }
      `}</style>

      <ScrollToTop />
    </>
  );
}
