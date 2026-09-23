// src/pages/GalleryPage.jsx
// Premium Event Gallery for AI CoLegion — "Moments in Motion"
// Strictly formatted, responsive, centered, with generous vertical rhythm and clean spacing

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
          Responsive max-width, perfectly centered, robust horizontal padding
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

        {/* ── Compact Hero Section (Optimized so 1st event is half-visible) ── */}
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
            EVENT SECTIONS (Event by Event)
        ══════════════════════════════════════════════════════════════════════ */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {filteredEvents.map((evt, evtIndex) => {
            const isFlagship = evt.id === 'hack-ai-thon-4' || evt.id === 'success-diaries-2025';

            return (
              <motion.section
                id={`gallery-event-${evt.id}`}
                key={evt.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: evtIndex * 0.03 }}
                style={{
                  position: 'relative',
                  width: '100%',
                  borderRadius: '28px',
                  backgroundColor: 'rgba(12, 13, 18, 0.92)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '32px',
                  backdropFilter: 'blur(20px)',
                  overflow: 'hidden',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6)',
                  boxSizing: 'border-box',
                }}
                className="hover:border-[#C9A96E]/30 transition-all duration-400 group"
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

                {/* ── Event Header Area ────────────────────────────────────── */}
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    paddingBottom: '24px',
                    marginBottom: '28px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                >
                  {/* Top line: [EVENT TYPE BADGE]  [DATE]  and [PHOTO COUNT] */}
                  <div
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          padding: '4px 12px',
                          borderRadius: '999px',
                          fontSize: '11px',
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
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12px',
                          color: '#94A3B8',
                          fontWeight: 500,
                        }}
                      >
                        <Calendar size={13} color="#C9A96E" />
                        {evt.dateBadge}
                      </span>
                      {isFlagship && (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '3px 10px',
                            borderRadius: '999px',
                            fontSize: '10px',
                            fontWeight: 800,
                            backgroundColor: 'rgba(245, 158, 11, 0.2)',
                            color: '#FDE68A',
                            border: '1px solid rgba(245, 158, 11, 0.4)',
                          }}
                        >
                          <Sparkles size={11} /> Flagship
                        </span>
                      )}
                    </div>

                    <div style={{ flexShrink: 0 }}>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '6px 14px',
                          borderRadius: '999px',
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#D4D4D8',
                        }}
                      >
                        <ImageIcon size={13} color="#C9A96E" />
                        {evt.images?.length || 0} {evt.images?.length === 1 ? 'Photo' : 'Photos'}
                      </span>
                    </div>
                  </div>

                  {/* Event Title & Subtitle */}
                  <div style={{ width: '100%', marginTop: '4px' }}>
                    <h2
                      style={{
                        fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                        letterSpacing: '-0.01em',
                        lineHeight: 1.25,
                        fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                        fontWeight: 400,
                        color: '#FFFFFF',
                        margin: '0 0 8px 0',
                      }}
                      className="group-hover:text-[#FBBF24] transition-colors"
                    >
                      {evt.title}
                    </h2>
                    
                    <p
                      style={{
                        fontSize: '13px',
                        color: '#8E877F',
                        margin: 0,
                        maxWidth: '760px',
                        lineHeight: 1.65,
                      }}
                    >
                      {evt.subtitle || evt.shortDesc}
                    </p>
                  </div>
                </div>

                {/* ── Event Photo Grid ──────────────────────────────────────── */}
                <div
                  className={`w-full grid gap-5 ${
                    evt.images.length === 1
                      ? 'grid-cols-1 max-w-lg mx-auto'
                      : 'grid-cols-1 md:grid-cols-2'
                  }`}
                >
                  {evt.images.map((img, imgIdx) => {
                    const isPoster = imgIdx === 0;

                    return (
                      <div
                        key={img.url || imgIdx}
                        onClick={() => setPreviewData({ event: evt, imageIndex: imgIdx })}
                        className="group/photo relative flex flex-col rounded-2xl overflow-hidden bg-[#040508] border border-white/[0.08] hover:border-[#C9A96E]/60 transition-all duration-300 hover:shadow-[0_12px_36px_rgba(0,0,0,0.7)] cursor-pointer"
                      >
                        {/* Image Canvas Box with clean letterbox centering */}
                        <div className="relative w-full h-[320px] sm:h-[380px] bg-[#020305] flex items-center justify-center p-2.5 overflow-hidden">
                          {/* Ambient background blur */}
                          <SafeImg
                            src={img.url}
                            fallback={img.fallback}
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover blur-xl opacity-20 scale-110 select-none pointer-events-none"
                          />

                          {/* Crisp image */}
                          <SafeImg
                            src={img.url}
                            fallback={img.fallback}
                            alt={img.alt || `${evt.title} photo`}
                            className="relative z-10 max-w-full max-h-full object-contain rounded-lg group-hover/photo:scale-[1.03] transition-transform duration-400"
                          />

                          {/* Hover Overlay with Preview Button */}
                          <div className="absolute inset-0 z-20 bg-black/40 opacity-0 group-hover/photo:opacity-100 transition-opacity duration-250 flex items-center justify-center backdrop-blur-[2px]">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/85 border border-[#C9A96E]/40 text-xs font-semibold text-white tracking-wide shadow-xl group-hover/photo:scale-105 transition-transform">
                              <Maximize2 size={13} className="text-[#FBBF24]" />
                              <span>Click to Expand</span>
                            </div>
                          </div>
                        </div>

                        {/* Image Caption & Meta Bar */}
                        <div className="px-4 py-3 bg-[#0D0E14] border-t border-white/[0.06] flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] shrink-0" />
                            <span className="text-xs font-medium text-[#E2E8F0] truncate">
                              {img.caption || (isPoster ? 'Official Poster' : 'Event Session')}
                            </span>
                          </div>
                          <span className="text-[11px] font-semibold text-[#71717A] shrink-0">
                            {imgIdx + 1} of {evt.images.length}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.section>
            );
          })}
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
          HIGH-DEFINITION LIGHTBOX MODAL
      ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {previewData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-2xl overflow-hidden"
            onClick={() => setPreviewData(null)}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-3xl bg-[#090A0E] border border-white/[0.12] shadow-[0_24px_80px_rgba(0,0,0,0.95)] overflow-hidden"
            >
              {/* Header Bar inside Lightbox */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08] bg-[#0E0F15]/95">
                <div className="flex items-center gap-3 truncate pr-4">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#C9A96E]/20 text-[#FBBF24] border border-[#C9A96E]/30 shrink-0">
                    {previewData.event.category}
                  </span>
                  <div className="truncate">
                    <h3 className="text-sm sm:text-base font-bold text-white truncate">
                      {previewData.event.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#A1A1AA] truncate">
                      {previewData.event.images[previewData.imageIndex]?.caption || previewData.event.subtitle}
                    </p>
                  </div>
                </div>

                {/* Right controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-[#D4D4D8]">
                    {previewData.imageIndex + 1} / {previewData.event.images.length}
                  </span>

                  <a
                    href={previewData.event.images[previewData.imageIndex]?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-white flex items-center justify-center transition-colors"
                    title="Open full size in new tab"
                  >
                    <ExternalLink size={14} />
                  </a>

                  <button
                    onClick={() => setPreviewData(null)}
                    aria-label="Close preview"
                    className="w-8 h-8 rounded-full bg-white/[0.08] hover:bg-white/[0.2] text-white flex items-center justify-center transition-colors ml-1 cursor-pointer"
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>

              {/* Main Image Stage */}
              <div className="relative flex-1 min-h-[300px] sm:min-h-[460px] max-h-[68vh] bg-[#040507] flex items-center justify-center p-3 sm:p-6 overflow-hidden select-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${previewData.event.id}-${previewData.imageIndex}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <SafeImg
                      src={previewData.event.images[previewData.imageIndex]?.url}
                      fallback={previewData.event.images[previewData.imageIndex]?.fallback}
                      alt={previewData.event.images[previewData.imageIndex]?.alt || previewData.event.title}
                      className="max-w-full max-h-[62vh] object-contain rounded-xl shadow-2xl drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Left/Right Prev/Next Buttons */}
                {previewData.event.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                      aria-label="Previous image"
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-black/95 text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 active:scale-95 z-20 shadow-xl cursor-pointer"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <button
                      onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                      aria-label="Next image"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-black/95 text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 active:scale-95 z-20 shadow-xl cursor-pointer"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Bottom Thumbnail Selector */}
              {previewData.event.images.length > 1 && (
                <div className="p-3 bg-[#0A0B10] border-t border-white/[0.08] flex items-center justify-center gap-3 overflow-x-auto">
                  {previewData.event.images.map((thumb, tIdx) => {
                    const isActive = tIdx === previewData.imageIndex;
                    return (
                      <button
                        key={tIdx}
                        onClick={() => setPreviewData({ ...previewData, imageIndex: tIdx })}
                        className={`relative w-14 h-11 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                          isActive
                            ? 'border-[#FBBF24] scale-105 shadow-[0_0_10px_rgba(251,191,36,0.5)]'
                            : 'border-white/10 opacity-50 hover:opacity-100 hover:border-white/30'
                        }`}
                      >
                        <SafeImg
                          src={thumb.url}
                          fallback={thumb.fallback}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollToTop />
      <Footer />
    </div>
  );
}
