// src/pages/GalleryPage.jsx
// Premium Event Gallery for AI CoLegion — "Moments in Motion"
// 2-Column Responsive Layout with In-Card Image Navigation and Fullscreen Lightbox Preview

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ChevronLeft, ChevronRight, X, Sparkles,
  Maximize2, ExternalLink, Calendar, ImageIcon,
  Sparkle
} from 'lucide-react';
import { EVENTS } from '../data/allEvents';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import ParticleWaveCanvas from '../landing/ParticleWaveCanvas';

// ─── Image Fallback Helper ──────────────────────────────────────────────────
const SafeImg = ({ src, fallback, alt, className = '', style = {} }) => {
  const [imgSrc, setImgSrc] = useState(src);
  useEffect(() => { setImgSrc(src); }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => {
        if (fallback && imgSrc !== fallback) {
          setImgSrc(fallback);
        }
      }}
    />
  );
};

// ─── Single Event Card (Side-by-Side 2-Column Grid Item) ────────────────────
const EventGalleryCard = ({ evt, evtIndex, onOpenPreview }) => {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const totalImgs = evt.images?.length || 0;
  const currentImg = evt.images?.[activeImgIdx] || evt.images?.[0];
  const isFlagship = evt.id === 'hack-ai-thon-4' || evt.id === 'success-diaries-2025';

  // Auto-rotate photos every 1.5 seconds if multiple images are present
  useEffect(() => {
    if (totalImgs <= 1 || isHovered) return;
    const interval = setInterval(() => {
      setActiveImgIdx((prev) => (prev + 1) % totalImgs);
    }, 1500);

    return () => clearInterval(interval);
  }, [totalImgs, isHovered]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveImgIdx((prev) => (prev - 1 + totalImgs) % totalImgs);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveImgIdx((prev) => (prev + 1) % totalImgs);
  };

  return (
    <motion.section
      id={`gallery-event-${evt.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: (evtIndex % 2) * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        width: '100%',
        borderRadius: '24px',
        backgroundColor: 'rgba(12, 13, 18, 0.92)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '24px',
        backdropFilter: 'blur(20px)',
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.55)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
      className="hover:border-[#C9A96E]/40 transition-all duration-400 group"
    >
      {/* Subtle top gold accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1.5px',
          background: 'linear-gradient(90deg, transparent, rgba(201, 169, 110, 0.4), transparent)',
        }}
      />

      {/* ── Top Meta Bar: Category, Date, Photo Count ─────────────────────── */}
      <div style={{ width: '100%', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: '999px',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                backgroundColor: 'rgba(201, 169, 110, 0.15)',
                color: '#FBBF24',
                border: '1px solid rgba(201, 169, 110, 0.3)',
              }}
            >
              {evt.category}
            </span>

            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: '#94A3B8', fontWeight: 500 }}>
              <Calendar size={12} color="#C9A96E" />
              {evt.dateBadge}
            </span>

            {isFlagship && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  fontSize: '10px',
                  fontWeight: 800,
                  backgroundColor: 'rgba(245, 158, 11, 0.2)',
                  color: '#FDE68A',
                  border: '1px solid rgba(245, 158, 11, 0.4)',
                }}
              >
                <Sparkles size={10} /> Flagship
              </span>
            )}
          </div>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 10px',
              borderRadius: '999px',
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: '11px',
              fontWeight: 600,
              color: '#D4D4D8',
            }}
          >
            <ImageIcon size={12} color="#C9A96E" />
            {totalImgs} {totalImgs === 1 ? 'Photo' : 'Photos'}
          </span>
        </div>

        {/* Title & Subtitle */}
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
            letterSpacing: '-0.01em',
            lineHeight: 1.2,
            fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)',
            fontWeight: 400,
            color: '#FFFFFF',
            margin: '0 0 4px 0',
          }}
          className="group-hover:text-[#FBBF24] transition-colors"
        >
          {evt.title}
        </h2>

        <p
          style={{
            fontSize: '12px',
            color: '#8E877F',
            margin: 0,
            lineHeight: 1.5,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {evt.subtitle || evt.shortDesc}
        </p>
      </div>

      {/* ── Interactive Image Frame with In-Card Navigation ────────────────── */}
      <div
        onClick={() => onOpenPreview(evt, activeImgIdx)}
        style={{
          position: 'relative',
          width: '100%',
          height: '340px',
          backgroundColor: '#030406',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          padding: '8px',
        }}
        className="group/photo hover:border-[#C9A96E]/60 transition-all duration-300"
      >
        {/* Background Ambient Glow */}
        <SafeImg
          src={currentImg?.url}
          fallback={currentImg?.fallback}
          alt=""
          className="absolute inset-0 w-full h-full object-cover blur-xl opacity-25 scale-110 select-none pointer-events-none"
        />

        {/* Crisp Display Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${evt.id}-${activeImgIdx}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <SafeImg
              src={currentImg?.url}
              fallback={currentImg?.fallback}
              alt={currentImg?.alt || evt.title}
              className="max-w-full max-h-full object-contain rounded-lg group-hover/photo:scale-[1.02] transition-transform duration-400 select-none drop-shadow-xl"
            />
          </motion.div>
        </AnimatePresence>

        {/* Hover Overlay with Expand icon */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.35)',
            backdropFilter: 'blur(2px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 15,
            pointerEvents: 'none',
          }}
          className="opacity-0 group-hover/photo:opacity-100 transition-opacity duration-200"
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '999px',
              backgroundColor: 'rgba(0, 0, 0, 0.85)',
              border: '1px solid rgba(201, 169, 110, 0.4)',
              fontSize: '11px',
              fontWeight: 600,
              color: '#FFFFFF',
              boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
            }}
          >
            <Maximize2 size={12} color="#FBBF24" />
            <span>Click to Preview</span>
          </div>
        </div>

        {/* Left & Right Chevrons inside Card (if > 1 image) */}
        {totalImgs > 1 && (
          <>
            <button
              onClick={handlePrev}
              aria-label="Previous photo"
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(8px)',
                cursor: 'pointer',
                zIndex: 20,
                transition: 'all 0.2s ease',
              }}
              className="hover:scale-110 hover:bg-black/95 active:scale-95"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              onClick={handleNext}
              aria-label="Next photo"
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(8px)',
                cursor: 'pointer',
                zIndex: 20,
                transition: 'all 0.2s ease',
              }}
              className="hover:scale-110 hover:bg-black/95 active:scale-95"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}

        {/* Caption Badge at Bottom Center */}
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 18,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            pointerEvents: 'none',
          }}
        >
          {currentImg?.caption && (
            <span
              style={{
                padding: '4px 12px',
                borderRadius: '999px',
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                fontSize: '10px',
                fontWeight: 600,
                color: '#F1F5F9',
                backdropFilter: 'blur(8px)',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
              }}
            >
              {currentImg.caption}
            </span>
          )}

          {/* Indicator Dots inside card */}
          {totalImgs > 1 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                padding: '3px 8px',
                borderRadius: '999px',
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                backdropFilter: 'blur(6px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                pointerEvents: 'auto',
              }}
            >
              {evt.images.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImgIdx(dotIdx);
                  }}
                  aria-label={`Go to photo ${dotIdx + 1}`}
                  style={{
                    width: dotIdx === activeImgIdx ? '14px' : '5px',
                    height: '5px',
                    borderRadius: '999px',
                    backgroundColor: dotIdx === activeImgIdx ? '#F59E0B' : 'rgba(255, 255, 255, 0.4)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    padding: 0,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
};

export default function GalleryPage() {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [previewData, setPreviewData] = useState(null); // { event, imageIndex }
  const [activeJumpEvent, setActiveJumpEvent] = useState(null);

  // Filter categories
  const categories = ['All', 'Flagship', 'Workshop', 'Hackathon', 'Career & DSA'];

  // Categorization logic
  const filteredEvents = useMemo(() => {
    return EVENTS.filter((evt) => {
      if (selectedFilter === 'All') return true;
      if (selectedFilter === 'Flagship') {
        return evt.id === 'hack-ai-thon-4' || evt.id === 'success-diaries-2025' || evt.id === 'hack-ai-thon-3';
      }
      if (selectedFilter === 'Workshop') {
        return evt.category?.toLowerCase().includes('workshop') ||
               evt.category?.toLowerCase().includes('bootcamp') ||
               evt.category?.toLowerCase().includes('foundation') ||
               evt.category?.toLowerCase().includes('supabase');
      }
      if (selectedFilter === 'Hackathon') {
        return evt.category?.toLowerCase().includes('hackathon') ||
               evt.id.includes('hack');
      }
      if (selectedFilter === 'Career & DSA') {
        return evt.category?.toLowerCase().includes('career') ||
               evt.category?.toLowerCase().includes('dsa') ||
               evt.id.includes('clash');
      }
      return true;
    });
  }, [selectedFilter]);

  // Total image count across all events
  const totalPhotosCount = useMemo(() => {
    return EVENTS.reduce((acc, evt) => acc + (evt.images?.length || 0), 0);
  }, []);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!previewData) return;
      if (e.key === 'Escape') {
        setPreviewData(null);
      } else if (e.key === 'ArrowLeft') {
        handlePrevImage();
      } else if (e.key === 'ArrowRight') {
        handleNextImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewData]);

  // Lock body scroll when preview modal is open
  useEffect(() => {
    if (previewData) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [previewData]);

  const handlePrevImage = () => {
    if (!previewData) return;
    const { event, imageIndex } = previewData;
    const total = event.images.length;
    const newIdx = (imageIndex - 1 + total) % total;
    setPreviewData({ event, imageIndex: newIdx });
  };

  const handleNextImage = () => {
    if (!previewData) return;
    const { event, imageIndex } = previewData;
    const total = event.images.length;
    const newIdx = (imageIndex + 1) % total;
    setPreviewData({ event, imageIndex: newIdx });
  };

  const scrollToEvent = (id) => {
    const el = document.getElementById(`gallery-event-${id}`);
    if (el) {
      const yOffset = -90; // account for top nav clearance
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveJumpEvent(id);
    }
  };

  const handleOpenPreview = (event, imageIndex = 0) => {
    setPreviewData({ event, imageIndex });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: '#07080A',
        color: '#EDEDED',
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflowX: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* ── Background Particle Canvas ────────────────────────────────────────── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <ParticleWaveCanvas />
      </div>

      {/* ── Ambient Background Lighting (contained, zero overflow) ───────────── */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(900px, 100vw)',
          height: '380px',
          background: 'radial-gradient(ellipse at center, rgba(201, 169, 110, 0.12) 0%, rgba(201, 169, 110, 0) 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* ══════════════════════════════════════════════════════════════════════
          MAIN CONTENT CONTAINER
          Responsive max-width, centered, 2-Column Side-by-Side Event Showcase
      ══════════════════════════════════════════════════════════════════════ */}
      <main
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '1240px',
          margin: '0 auto',
          boxSizing: 'border-box',
          paddingTop: '88px',
          paddingBottom: '80px',
        }}
        className="px-4 sm:px-8 md:px-10 lg:px-12"
      >
        {/* ── Top Bar: Back Button & Total Photos Badge ─────────────────────── */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '16px',
          }}
        >
          <button
            onClick={() => navigate('/events')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '999px',
              backgroundColor: 'rgba(18, 19, 26, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              fontSize: '12px',
              fontWeight: 500,
              color: '#D4D4D8',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              backdropFilter: 'blur(12px)',
            }}
            className="hover:border-[#C9A96E]/50 hover:text-white"
            aria-label="Back to Events"
          >
            <ArrowLeft size={14} color="#C9A96E" />
            <span>Back to Events</span>
          </button>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 12px',
              borderRadius: '999px',
              backgroundColor: 'rgba(18, 19, 26, 0.85)',
              border: '1px solid rgba(201, 169, 110, 0.3)',
              fontSize: '11px',
              fontWeight: 600,
              color: '#FBBF24',
              backdropFilter: 'blur(12px)',
            }}
          >
            <Sparkles size={12} color="#FBBF24" />
            <span>{totalPhotosCount} Photos in Archive</span>
          </div>
        </div>

        {/* ── Compact Hero Section ─────────────────────────────────────────── */}
        <header
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '28px',
          }}
        >
          {/* Eyebrow badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 14px',
              borderRadius: '999px',
              backgroundColor: '#13141C',
              border: '1px solid rgba(201, 169, 110, 0.25)',
              fontSize: '10px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.18em',
              color: '#C9A96E',
              marginBottom: '10px',
            }}
          >
            <Sparkle size={11} color="#FBBF24" />
            AI CoLegion Visual Archives
          </div>

          {/* Main Title */}
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
              textTransform: 'none',
              letterSpacing: '-0.01em',
              lineHeight: 1.15,
              fontSize: 'clamp(1.75rem, 3.2vw, 2.6rem)',
              fontWeight: 400,
              color: '#FBF8F5',
              margin: '0 0 8px 0',
            }}
          >
            Moments in <span style={{ fontStyle: 'italic', color: '#C9A96E' }}>Motion</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              maxWidth: '680px',
              lineHeight: 1.5,
              fontSize: '13px',
              color: '#A1A1AA',
              margin: '0 auto 16px auto',
              padding: '0 12px',
            }}
          >
            A chronological gallery of posters, sessions, and milestone captures from every event. Click any photo to preview.
          </p>

          {/* Category Filters Row */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '14px',
            }}
          >
            {categories.map((cat) => {
              const active = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedFilter(cat)}
                  style={{
                    padding: '6px 16px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: active ? 700 : 500,
                    transition: 'all 0.25s ease',
                    cursor: 'pointer',
                    border: active ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                    backgroundColor: active ? '#C9A96E' : 'rgba(18, 19, 26, 0.85)',
                    color: active ? '#0A0800' : '#A1A1AA',
                    boxShadow: active ? '0 0 16px rgba(201, 169, 110, 0.4)' : 'none',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* "JUMP TO:" Compact Bar */}
          <div
            style={{
              maxWidth: '920px',
              width: '100%',
              background: 'rgba(18, 19, 26, 0.55)',
              border: '1px solid rgba(255, 255, 255, 0.07)',
              backdropFilter: 'blur(12px)',
              borderRadius: '999px',
              padding: '8px 18px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <span
              style={{
                fontSize: '10px',
                fontWeight: 800,
                color: '#8E877F',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                marginRight: '4px',
                flexShrink: 0,
              }}
            >
              JUMP TO:
            </span>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '5px',
              }}
            >
              {filteredEvents.map((evt) => (
                <button
                  key={evt.id}
                  onClick={() => scrollToEvent(evt.id)}
                  style={{
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '11px',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                    border: activeJumpEvent === evt.id ? '1px solid rgba(201, 169, 110, 0.6)' : '1px solid rgba(255, 255, 255, 0.05)',
                    backgroundColor: activeJumpEvent === evt.id ? 'rgba(201, 169, 110, 0.2)' : 'rgba(10, 11, 16, 0.7)',
                    color: activeJumpEvent === evt.id ? '#FBBF24' : '#8E9BB0',
                  }}
                >
                  {evt.title}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* ══════════════════════════════════════════════════════════════════════
            2-COLUMN SIDE-BY-SIDE EVENT SHOWCASE GRID
        ══════════════════════════════════════════════════════════════════════ */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredEvents.map((evt, evtIndex) => (
            <EventGalleryCard
              key={evt.id}
              evt={evt}
              evtIndex={evtIndex}
              onOpenPreview={handleOpenPreview}
            />
          ))}
        </div>

        {/* ── Empty State ─────────────────────────────────────────────────── */}
        {filteredEvents.length === 0 && (
          <div className="w-full text-center py-20 bg-[#0C0D12]/60 rounded-3xl border border-white/[0.06]">
            <ImageIcon size={40} className="mx-auto text-[#71717A] mb-3 opacity-50" />
            <h3 className="text-lg font-bold text-white mb-2">No Events Found</h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-sm mx-auto mb-5">
              No photo galleries match the selected category filter.
            </p>
            <button
              onClick={() => setSelectedFilter('All')}
              className="px-5 py-2.5 rounded-full bg-[#C9A96E] text-black font-semibold text-xs hover:bg-[#E8BD8C] transition-colors cursor-pointer"
            >
              Show All Events
            </button>
          </div>
        )}
      </main>

      {/* ══════════════════════════════════════════════════════════════════════
          HIGH-DEFINITION LIGHTBOX MODAL (Matches Image 2 reference exactly)
      ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {previewData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-2xl overflow-hidden"
            onClick={() => setPreviewData(null)}
          >
            {/* Modal Stage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '1100px',
                height: '86vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(9, 10, 14, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '28px',
                overflow: 'hidden',
                boxShadow: '0 28px 80px rgba(0, 0, 0, 0.95)',
                padding: '16px',
              }}
            >
              {/* Circular Close Button at Top Right (Matches Reference) */}
              <button
                onClick={() => setPreviewData(null)}
                aria-label="Close preview"
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 40,
                  transition: 'all 0.2s ease',
                  backdropFilter: 'blur(12px)',
                }}
                className="hover:scale-110 hover:bg-white/20 active:scale-95 shadow-lg"
              >
                <X size={22} />
              </button>

              {/* Main Full-Size Image Frame */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: 'calc(100% - 70px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  userSelect: 'none',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${previewData.event.id}-${previewData.imageIndex}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <SafeImg
                      src={previewData.event.images[previewData.imageIndex]?.url}
                      fallback={previewData.event.images[previewData.imageIndex]?.fallback}
                      alt={previewData.event.images[previewData.imageIndex]?.alt || previewData.event.title}
                      className="max-w-full max-h-full object-contain rounded-xl shadow-2xl drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Left/Right Large Floating Circular Chevrons */}
                {previewData.event.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                      aria-label="Previous image"
                      style={{
                        position: 'absolute',
                        left: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(0, 0, 0, 0.75)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(12px)',
                        cursor: 'pointer',
                        zIndex: 30,
                        transition: 'all 0.2s ease',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                      }}
                      className="hover:scale-110 hover:bg-black/95 active:scale-95"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    <button
                      onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                      aria-label="Next image"
                      style={{
                        position: 'absolute',
                        right: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(0, 0, 0, 0.75)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(12px)',
                        cursor: 'pointer',
                        zIndex: 30,
                        transition: 'all 0.2s ease',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                      }}
                      className="hover:scale-110 hover:bg-black/95 active:scale-95"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}
              </div>

              {/* Bottom Caption Pill & Navigation Indicator Dots (Matches Reference Image 2) */}
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  paddingTop: '10px',
                }}
              >
                {/* Caption Pill */}
                <div
                  style={{
                    padding: '5px 16px',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#F8FAFC',
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
                  }}
                >
                  {previewData.event.images[previewData.imageIndex]?.caption || previewData.event.title}
                </div>

                {/* Indicator Dots / Slider */}
                {previewData.event.images.length > 1 && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      backgroundColor: 'rgba(0, 0, 0, 0.65)',
                      backdropFilter: 'blur(6px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    {previewData.event.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewData({ ...previewData, imageIndex: i });
                        }}
                        aria-label={`Go to image ${i + 1}`}
                        style={{
                          width: i === previewData.imageIndex ? '18px' : '6px',
                          height: '6px',
                          borderRadius: '999px',
                          backgroundColor: i === previewData.imageIndex ? '#F59E0B' : 'rgba(255, 255, 255, 0.4)',
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'all 0.25s ease',
                          padding: 0,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollToTop />
      <Footer />
    </div>
  );
}
