// src/components/SplitTextReveal.jsx
// Free GSAP + manual JS/CSS span-wrapped split-text image reveal component
// No paid Club GreenSock plugins used — text splitting implemented manually

import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../utils/gsapConfig';
import { Calendar, ArrowRight, Sparkles, MapPin } from 'lucide-react';

const SplitTextReveal = ({ event }) => {
  const { id, name, shortName, nameSecondPart, shortDescription, displayDate, venue, image, category } = event;
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Master Timeline for split reveal
      const tl = gsap.timeline({ paused: true });

      tl.to('.split-mask-left', {
        xPercent: -105,
        duration: 0.65,
        ease: 'power3.inOut',
      });
      tl.to(
        '.split-mask-right',
        {
          xPercent: 105,
          duration: 0.65,
          ease: 'power3.inOut',
        },
        '<'
      );
      tl.to(
        '.split-reveal-img',
        {
          scale: 1.05,
          filter: 'brightness(0.55)',
          duration: 0.8,
          ease: 'power2.out',
        },
        '<'
      );
      tl.to(
        '.split-reveal-content',
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'power2.out',
          pointerEvents: 'all',
        },
        '-=0.3'
      );
      tl.to(
        '.split-hint',
        {
          opacity: 0,
          duration: 0.2,
        },
        '<'
      );

      // Branch 1: Desktop (> 1024px) — hover triggered
      mm.add('(min-width: 1024px)', () => {
        const handleMouseEnter = () => tl.play();
        const handleMouseLeave = () => tl.reverse();

        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);

        return () => {
          el.removeEventListener('mouseenter', handleMouseEnter);
          el.removeEventListener('mouseleave', handleMouseLeave);
        };
      });

      // Branch 2: Mobile / Tablet (< 1023px) — ScrollTrigger into view + tap toggle
      mm.add('(max-width: 1023px)', () => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 75%',
          onEnter: () => tl.play(),
          onLeaveBack: () => tl.reverse(),
        });

        // Optional tap toggle on mobile
        let isRevealed = false;
        const handleTap = () => {
          if (isRevealed) {
            tl.reverse();
          } else {
            tl.play();
          }
          isRevealed = !isRevealed;
        };
        el.addEventListener('click', handleTap);
        return () => el.removeEventListener('click', handleTap);
      });
    }, containerRef);

    return () => ctx.revert();
  }, [id]);

  return (
    <article
      ref={containerRef}
      className="split-text-card"
      aria-label={`Featured event: ${name}`}
      style={{
        position: 'relative',
        minHeight: '440px',
        overflow: 'hidden',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        boxShadow: 'var(--shadow-card)',
        cursor: 'pointer',
      }}
    >
      {/* 1. Underlying Thumbnail Image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <img
          className="split-reveal-img"
          src={image}
          alt={`${name} thumbnail`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.3)',
            willChange: 'transform, filter',
          }}
          loading="lazy"
        />
        {/* Solid dark overlay (no gradient) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#0A0A0F',
            opacity: 0.35,
          }}
        />
      </div>

      {/* 2. Manual Split-Text Overlay (Span-wrapped) */}
      {/* Left Masking Panel */}
      <div
        className="split-mask-left"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '50%',
          background: 'var(--bg-primary)',
          borderRight: '1px solid var(--border)',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingRight: '16px',
          paddingLeft: '24px',
          willChange: 'transform',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: 'clamp(1.75rem, 4.5vw, 3.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: 'var(--text-primary)',
            textAlign: 'right',
            lineHeight: 1.05,
            whiteSpace: 'normal',
          }}
        >
          {shortName}
        </span>
      </div>

      {/* Right Masking Panel */}
      <div
        className="split-mask-right"
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: '50%',
          background: 'var(--bg-primary)',
          borderLeft: '1px solid var(--border)',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingLeft: '16px',
          paddingRight: '24px',
          willChange: 'transform',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: 'clamp(1.75rem, 4.5vw, 3.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: 'var(--accent-primary)',
            lineHeight: 1.05,
            whiteSpace: 'normal',
          }}
        >
          {nameSecondPart}
        </span>
      </div>

      {/* Hover/Scroll Hint badge */}
      <div
        className="split-hint"
        style={{
          position: 'absolute',
          top: '20px',
          right: '24px',
          zIndex: 12,
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border)',
            padding: '4px 10px',
            borderRadius: '16px',
          }}
        >
          <Sparkles size={12} color="var(--accent-primary)" />
          Reveal on hover
        </span>
      </div>

      {/* 3. Revealed Content (Fades in over revealed image) */}
      <div
        className="split-reveal-content"
        style={{
          position: 'relative',
          zIndex: 20,
          minHeight: '440px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 'clamp(24px, 4vw, 44px)',
          opacity: 0,
          transform: 'translateY(18px)',
          pointerEvents: 'none',
          willChange: 'transform, opacity',
        }}
      >
        {/* Badges */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap' }}>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '0.6875rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              background: 'var(--bg-primary)',
              color: 'var(--accent-primary)',
              border: '1px solid var(--accent-primary)',
            }}
          >
            {category}
          </span>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              background: 'rgba(34, 197, 94, 0.15)',
              color: '#22C55E',
              border: '1px solid rgba(34, 197, 94, 0.35)',
            }}
          >
            Featured Event
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: 'clamp(1.5rem, 3.5vw, 2.375rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            marginBottom: '10px',
            lineHeight: 1.15,
          }}
        >
          {name}
        </h3>

        {/* Date & Venue */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={15} color="var(--accent-primary)" />
            <span style={{ fontSize: '0.9375rem', color: 'var(--text-primary)', fontWeight: 500 }}>
              {displayDate}
            </span>
          </div>
          {venue && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={15} color="var(--text-muted)" />
              <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                {venue}
              </span>
            </div>
          )}
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: 'clamp(0.9375rem, 1.4vw, 1.0625rem)',
            color: 'var(--text-secondary)',
            lineHeight: 1.65,
            maxWidth: '640px',
            marginBottom: '26px',
          }}
        >
          {shortDescription}
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Link
            to={`/events/${id}`}
            className="btn btn-secondary"
            style={{
              fontSize: '0.9375rem',
              padding: '12px 24px',
              background: 'var(--bg-primary)',
            }}
          >
            View Details
            <ArrowRight size={16} />
          </Link>

          <Link
            to={`/register?event=${id}`}
            className="btn btn-primary"
            style={{
              fontSize: '0.9375rem',
              padding: '12px 28px',
            }}
          >
            Register Now
          </Link>
        </div>
      </div>
    </article>
  );
};

export default SplitTextReveal;
