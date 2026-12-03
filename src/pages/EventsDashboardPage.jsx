// src/pages/EventsDashboardPage.jsx
// Premium Editorial Event Carousel & Showcase
// Inspired by high-end technology & design publications
// Preserves brand identity, existing event data, navigation, and typography

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import ParticleWaveCanvas from '../landing/ParticleWaveCanvas';
import { EVENTS } from '../data/allEvents';
import {
  ArrowRight, ArrowUpRight, Calendar, Clock, MapPin,
  Users, Database, FileText, Laptop, ExternalLink,
  ChevronLeft, ChevronRight, ImageIcon, Bot,
  Code, BookOpen, Trophy, Zap, Network, Brain,
  Sparkles, Star, Monitor, Target, X, ArrowDown
} from 'lucide-react';

// ─── Utility Components ────────────────────────────────────────────────────────
const Glass = ({ children, style = {}, className = '', ...rest }) => (
  <div
    className={className}
    style={{
      background: 'rgba(18, 18, 22, 0.75)',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRadius: '20px',
      ...style,
    }}
    {...rest}
  >
    {children}
  </div>
);

const SafeImg = ({ src, fallback, alt, style, className = '' }) => {
  const [s, setS] = useState(src);
  useEffect(() => { setS(src); }, [src]);
  return (
    <img
      src={s}
      alt={alt}
      className={className}
      style={style}
      onError={() => { if (fallback && s !== fallback) setS(fallback); }}
    />
  );
};

// ─── Reusable Event Card ───────────────────────────────────────────────────────
const EventCard = ({ evt, onSelect, isFlagship = false }) => (
  <div
    onClick={() => onSelect(evt)}
    className={`event-card-shell group relative flex flex-col justify-between rounded-[28px] backdrop-blur-xl transition-colors duration-300 cursor-pointer ${
      isFlagship
        ? 'flagship-card'
        : 'bg-[#0E0F14]/90 hover:bg-[#14161F]/95 border border-white/[0.08] hover:border-[#C9A96E]/50'
    }`}
  >
    {/* ── Flagship-only animated layers ─────────────────────────────── */}
    {isFlagship && (
      <>
        {/* Rotating conic-gradient border ring */}
        <span className="flagship-ring" aria-hidden />
        {/* Bright diagonal shimmer sweep */}
        <span className="flagship-shimmer-sweep" aria-hidden />
        {/* Pulsing bottom glow */}
        <span className="flagship-bottom-glow" aria-hidden />
        {/* Corner sparkle dots */}
        <span className="flagship-spark flagship-spark-tl" aria-hidden />
        <span className="flagship-spark flagship-spark-tr" aria-hidden />
        {/* Badge */}
        <div className="flagship-badge">
          <Sparkles size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '3px' }} />
          Flagship
        </div>
      </>
    )}

    {/* Poster Container */}
    <div className={`event-card-poster relative z-[3] w-full aspect-[4/5] rounded-[20px] overflow-hidden bg-[#060709] flex items-center justify-center transition-all duration-500 ${
      isFlagship
        ? 'border border-[#C9A96E]/30 group-hover:border-[#C9A96E]/70 group-hover:shadow-[0_0_24px_rgba(201,169,110,0.25)]'
        : 'border border-white/[0.06] group-hover:border-[#C9A96E]/30'
    }`}>
      <SafeImg
        src={evt.images[0]?.url}
        fallback={evt.images[0]?.fallback}
        alt=""
        className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-35 scale-125 select-none pointer-events-none"
      />

      <SafeImg
        src={evt.images[0]?.url}
        fallback={evt.images[0]?.fallback}
        alt={evt.title}
        className="event-card-poster-img relative z-10 max-w-full max-h-full object-contain rounded-xl drop-shadow-xl"
      />
    </div>
    {/* Title Bar */}
    <div className="event-card-titlebar relative z-[3]">
      <h3 className="event-card-title font-bold text-white tracking-tight group-hover:text-[#FBBF24] transition-colors">
        {evt.title}
      </h3>
      <div className={`event-card-arrow rounded-full text-[#94A3B8] group-hover:text-black flex items-center justify-center transition-all duration-300 group-hover:scale-110 shrink-0 shadow-md ${
        isFlagship
          ? 'bg-[#C9A96E]/20 group-hover:bg-[#FBBF24] border border-[#C9A96E]/30'
          : 'bg-white/[0.06] group-hover:bg-[#FBBF24]'
      }`}>
        <ArrowUpRight size={19} />
      </div>
    </div>
  </div>
);

// ─── Event Details Modal (Cinematic Editorial Case-Study Layout) ──────────────
const EventDetailModal = ({ event, allEvents, onClose }) => {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [showingPrev, setShowingPrev] = useState(false);

  // The event currently being shown (latest or previous)
  const latestEvent = event;
  const prevEvent = event?.previousVersionId
    ? allEvents.find(e => e.id === event.previousVersionId)
    : null;
  const displayEvent = showingPrev && prevEvent ? prevEvent : latestEvent;

  const images = displayEvent?.images && displayEvent.images.length > 0 ? displayEvent.images : [];
  const totalImages = images.length;

  // Lock background scroll while modal is open
  useEffect(() => {
    if (!event) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [event]);

  // Reset everything when the root event changes
  useEffect(() => {
    setActiveImgIdx(0);
    setShowingPrev(false);
  }, [event]);

  // Reset image index when toggling version
  useEffect(() => {
    setActiveImgIdx(0);
  }, [showingPrev]);

  // Auto-rotate photos
  useEffect(() => {
    if (totalImages <= 1) return;
    const interval = setInterval(() => {
      setActiveImgIdx((prev) => (prev + 1) % totalImages);
    }, 3000);
    return () => clearInterval(interval);
  }, [totalImages, activeImgIdx]);

  if (!event) return null;

  const currentImage = images[activeImgIdx] || images[0];

  const handlePrevImg = (e) => { e?.stopPropagation?.(); setActiveImgIdx((prev) => (prev - 1 + totalImages) % totalImages); };
  const handleNextImg = (e) => { e?.stopPropagation?.(); setActiveImgIdx((prev) => (prev + 1) % totalImages); };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[2000] flex items-center justify-center p-3 sm:p-5 lg:p-8 bg-black/85 backdrop-blur-2xl"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 16 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="relative w-[96vw] sm:w-[94vw] lg:w-[92vw] max-w-[1440px] max-h-[92vh] overflow-hidden rounded-3xl bg-[#090A0D] border border-white/[0.12] text-[#F1EDE8] shadow-[0_36px_100px_rgba(0,0,0,0.95)] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-30 w-11 h-11 rounded-full bg-black/75 hover:bg-white/[0.16] border border-white/[0.16] flex items-center justify-center text-[#D4CFC8] hover:text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Modal Inner Scroll Area */}
          <div
            className="event-modal-scroll overflow-y-auto no-scrollbar flex-1 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              padding: 'clamp(56px, 7vh, 64px) clamp(20px, 4vw, 48px) clamp(24px, 4vw, 44px)',
            }}
          >
            {/* LEFT COLUMN */}
            <AnimatePresence mode="wait">
              <motion.div
                key={displayEvent.id}
                initial={{ opacity: 0, x: showingPrev ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: showingPrev ? 20 : -20 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="lg:col-span-6 flex flex-col gap-7 sm:gap-9 justify-center items-center text-center pr-0 lg:pr-4"
              >
                {/* Edition label when showing previous */}
                {showingPrev && (
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/30">
                    <ChevronLeft size={13} color="#C9A96E" />
                    <span className="text-[0.68rem] font-bold tracking-[0.15em] uppercase text-[#C9A96E]">Previous Edition</span>
                  </div>
                )}

                {/* Title & Subtitle */}
                <div className="flex flex-col items-center text-center">
                  <h2
                    style={{ fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif", fontStyle: 'italic' }}
                    className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#FBF8F5] leading-[1.15] mb-2 tracking-wide text-center"
                  >
                    {displayEvent.title}
                  </h2>
                  <div className="flex items-center justify-center gap-2 flex-wrap text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase text-center">
                    <span className="text-[#FBBF24]">{displayEvent.dateBadge}</span>
                    <span className="text-[#B8B2A8]/50">•</span>
                    <span className="text-[#B8B2A8]">{displayEvent.subtitle}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-[15px] text-[#C4BEB5] leading-[1.7] max-w-[560px] font-normal m-0 text-center mx-auto">
                  {displayEvent.description}
                </p>

                {/* Key Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 w-full my-1">
                  {displayEvent.features.map(({ icon: Icon, label, color, bg }) => (
                    <div key={label} className="flex items-center justify-center gap-2.5 py-0.5">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: bg }}>
                        <Icon size={15} color={color} />
                      </div>
                      <span className="text-[13px] sm:text-sm font-medium text-[#E8E4DE]">{label}</span>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-3 border-t border-white/[0.1] w-full">
                  {displayEvent.stats.map(({ value, label }, idx) => (
                    <div key={label} className={`flex-1 text-center ${idx < displayEvent.stats.length - 1 ? 'border-r border-white/[0.1]' : ''}` }>
                      <p className="text-base sm:text-lg font-bold text-white tracking-tight mb-0.5">{value}</p>
                      <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B8B2A8]">{label}</p>
                    </div>
                  ))}
                </div>

                {/* Edition switcher — inline, bottom of left column */}
                {prevEvent && (
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '2px',
                    padding: '3px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(10,11,15,0.7)',
                    backdropFilter: 'blur(12px)',
                    marginTop: '4px',
                  }}>
                    <button
                      onClick={() => setShowingPrev(false)}
                      style={{
                        padding: '5px 14px',
                        borderRadius: '999px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        letterSpacing: '0.13em',
                        textTransform: 'uppercase',
                        transition: 'all 0.2s ease',
                        background: !showingPrev ? '#C9A96E' : 'transparent',
                        color: !showingPrev ? '#0A0800' : 'rgba(140,132,122,0.7)',
                        boxShadow: !showingPrev ? '0 1px 8px rgba(201,169,110,0.3)' : 'none',
                      }}
                    >
                      Latest
                    </button>
                    <button
                      onClick={() => setShowingPrev(true)}
                      style={{
                        padding: '5px 14px',
                        borderRadius: '999px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        letterSpacing: '0.13em',
                        textTransform: 'uppercase',
                        transition: 'all 0.2s ease',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        background: showingPrev ? '#C9A96E' : 'transparent',
                        color: showingPrev ? '#0A0800' : 'rgba(140,132,122,0.7)',
                        boxShadow: showingPrev ? '0 1px 8px rgba(201,169,110,0.3)' : 'none',
                      }}
                    >
                      <ChevronLeft size={11} strokeWidth={2.5} />
                      Previous edition
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* RIGHT COLUMN: Photo showcase */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center w-full">
              <div
                className="relative w-full rounded-3xl overflow-hidden bg-[#040507] border border-white/[0.10] flex items-center justify-center p-3 group"
                style={{ height: 'clamp(260px, 48dvh, 520px)' }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${displayEvent.id}-${activeImgIdx}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <SafeImg
                      src={currentImage?.url}
                      fallback={currentImage?.fallback}
                      alt={currentImage?.alt || displayEvent.title}
                      className="w-full h-full object-contain rounded-2xl select-none"
                    />
                  </motion.div>
                </AnimatePresence>

                {totalImages > 1 && (
                  <>
                    <button onClick={handlePrevImg} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/75 hover:bg-black/95 text-white/90 hover:text-white border border-white/25 flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer z-10">
                      <ChevronLeft size={18} />
                    </button>
                    <button onClick={handleNextImg} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/75 hover:bg-black/95 text-white/90 hover:text-white border border-white/25 flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer z-10">
                      <ChevronRight size={18} />
                    </button>
                    <div className="absolute bottom-4 inset-x-0 flex flex-col items-center justify-center gap-2 pointer-events-none z-10">
                      {currentImage?.caption && (
                        <span className="px-3.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs font-semibold tracking-wide text-white/95 shadow-md">
                          {currentImage.caption}
                        </span>
                      )}
                      <div className="flex items-center gap-1.5 pointer-events-auto bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 shadow-md">
                        {images.map((_, i) => (
                          <button
                            key={i}
                            onClick={(e) => { e.stopPropagation(); setActiveImgIdx(i); }}
                            className={`transition-all duration-300 rounded-full cursor-pointer ${i === activeImgIdx ? 'w-5 h-1.5 bg-[#F59E0B]' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/80'}`}
                            aria-label={`Go to photo ${i + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ─── Main Editorial Events Showcase ───────────────────────────────────────────
export default function EventsDashboardPage() {
  const navigate = useNavigate();
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const total = EVENTS.length;

  const nextSlide = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-rotate every 1.5 seconds
  useEffect(() => {
    if (selectedEvent || isPaused) return;

    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 1500);

    return () => clearInterval(interval);
  }, [total, selectedEvent, isPaused]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'Escape' && selectedEvent) setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextSlide, prevSlide, selectedEvent]);

  // Touch swipe handling
  const touchStartX = useRef(null);
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) nextSlide();
    if (diff < -45) prevSlide();
    touchStartX.current = null;
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const activeEvent = EVENTS[activeIdx];

  const scrollToArchive = () => {
    const el = document.getElementById('events-archive-timeline');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#07080A',
        color: '#EDE8E1',
        overflowX: 'hidden',
        position: 'relative',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Landing page starlight background animation */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <ParticleWaveCanvas />
      </div>

      {/* ── Main Editorial Showcase Hero ───────────────────────────────────── */}
      <main
        className="editorial-showcase-main"
        style={{
          position: 'relative',
          zIndex: 1,
          minHeight: 'calc(100vh - 80px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingTop: '92px',
          paddingBottom: '40px',
        }}
      >
        <div
          style={{
            maxWidth: '1380px',
            margin: '0 auto',
            width: '100%',
            padding: '0 24px',
            boxSizing: 'border-box',
          }}
        >
          {/* Two-column editorial layout */}
          <div className="editorial-showcase-grid">

            {/* ── Left Column: Editorial Introduction ────────────────────────── */}
            <div className="editorial-left-col">
              {/* Large Headline */}
              <h1 className="editorial-headline">
                <span className="editorial-headline-line">People.</span>
                <span className="editorial-headline-line">Ideas.</span>
                <span
                  className="editorial-headline-accent"
                  style={{ fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif", fontStyle: 'italic' }}
                >
                  Real
                </span>
                <span
                  className="editorial-headline-accent"
                  style={{ fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif", fontStyle: 'italic' }}
                >
                  Moments.
                </span>
              </h1>

              {/* Dynamic Active Event Gist & Title */}
              <div className="editorial-active-event-block">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEvent.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="editorial-event-info"
                  >
                    <div className="editorial-event-badge-row">
                      <span className="editorial-category-tag">{activeEvent.category}</span>
                      <span className="editorial-date-tag">{activeEvent.dateBadge}</span>
                    </div>

                    <h2 className="editorial-event-title">
                      {activeEvent.title}
                    </h2>

                    <p className="editorial-event-gist">
                      {activeEvent.shortDesc || activeEvent.subtitle || activeEvent.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Primary Action Buttons */}
              <div className="editorial-cta-wrap">
                <button
                  onClick={() => setSelectedEvent(activeEvent)}
                  className="editorial-btn-explore"
                  aria-label={`View details for ${activeEvent.title}`}
                >
                  <span>View More</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => navigate('/gallery')}
                  className="editorial-btn-gallery"
                  aria-label="View Events Gallery"
                >
                  <span>View Events Gallery</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              {/* Bottom Carousel Navigation Controls (Desktop) */}
              <div className="editorial-bottom-nav">
                <div className="editorial-dots">
                  {EVENTS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIdx(i)}
                      aria-label={`Go to event ${i + 1}`}
                      className={`editorial-dot ${i === activeIdx ? 'active' : ''}`}
                    />
                  ))}
                </div>
                <div className="editorial-counter">
                  <span>{String(activeIdx + 1).padStart(2, '0')}</span>
                  <span className="editorial-counter-divider">/</span>
                  <span>{String(total).padStart(2, '0')}</span>
                </div>
              </div>
            </div>

            {/* ── Right Column: 3D Layered Event Showcase Carousel ────────────── */}
            <div
              className="editorial-right-col"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              {/* Flanking Arrow Controls */}
              <button
                onClick={prevSlide}
                aria-label="Previous event"
                className="carousel-nav-btn carousel-nav-prev"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={nextSlide}
                aria-label="Next event"
                className="carousel-nav-btn carousel-nav-next"
              >
                <ChevronRight size={20} />
              </button>

              {/* 3D Stack Stage */}
              <div className="carousel-3d-stage">
                {EVENTS.map((evt, idx) => {
                  // Calculate shortest circular offset relative to activeIdx
                  let offset = idx - activeIdx;
                  if (offset < -Math.floor(total / 2)) offset += total;
                  if (offset > Math.floor(total / 2)) offset -= total;

                  const isActive = offset === 0;
                  const isPrev = offset === -1;
                  const isNext = offset === 1;
                  const isFarPrev = offset === -2;
                  const isFarNext = offset === 2;
                  const isVisible = Math.abs(offset) <= 2;

                  if (!isVisible) return null;

                  return (
                    <div
                      key={evt.id}
                      onClick={() => {
                        if (isActive) {
                          setSelectedEvent(evt);
                        } else {
                          setActiveIdx(idx);
                        }
                      }}
                      className={`carousel-card-layer ${isActive
                        ? 'layer-active'
                        : isPrev
                          ? 'layer-prev'
                          : isNext
                            ? 'layer-next'
                            : isFarPrev
                              ? 'layer-far-prev'
                              : 'layer-far-next'
                        }`}
                    >
                      <div className="carousel-card-inner">
                        {/* Event poster / photo */}
                        <div className="carousel-card-image-wrap">
                          <SafeImg
                            src={evt.images[0]?.url}
                            fallback={evt.images[0]?.fallback}
                            alt={evt.title}
                            className="carousel-card-img"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Mobile Dots */}
              <div className="editorial-mobile-dots">
                {EVENTS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIdx(i)}
                    aria-label={`Go to event ${i + 1}`}
                    className={`editorial-dot ${i === activeIdx ? 'active' : ''}`}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* ── Secondary Archive: Categorized Event Sections ─────────────────── */}
      <section
        id="events-archive-timeline"
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1200px',
          margin: '40px auto 0',
          padding: '60px 24px 80px',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#E8BD8C' }}>
            COMPLETE TIMELINE
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 400,
              color: '#FFFFFF',
              marginTop: '6px',
              marginBottom: 0,
            }}
          >
            All Events
          </h2>
        </div>

        {/* ── Filter Tab Bar ────────────────────────────────────────────── */}
        <div className="events-filter-wrap">
          {[
            { key: 'all',      label: 'All Events' },
            { key: 'flagship', label: 'Flagship' },
            { key: 'workshop', label: 'Workshops' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`events-filter-tab ${activeFilter === tab.key ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Filtered Cards Grid ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 lg:gap-10" style={{ marginTop: '40px' }}>
          {EVENTS.filter(e => {
            if (activeFilter === 'all') return true;
            if (activeFilter === 'flagship') return [
              'hack-ai-thon-4', 'success-diaries-2025',
            ].includes(e.id);
            if (activeFilter === 'workshop') return [
              'OpenCV Workshop', 'RL Workshop', 'LLM Workshop', 'The RAG Workshop',
              'NVIDIA Workshop', 'Flutter & Supabase', 'ML Foundation',
              'AI Agent Workshop', 'DSA Coding Contest',
            ].includes(e.category);
            return true;
          }).map((evt) => {
            const isFlagship = ['Career Guidance', 'Hackathon 4.0', 'Hackathon 3.0'].includes(evt.category);
            return <EventCard key={evt.id} evt={evt} onSelect={setSelectedEvent} isFlagship={isFlagship} />;
          })}
        </div>

        {/* Footer spacer badge */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '60px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '12px 24px', borderRadius: '12px', background: 'rgba(232,189,140,0.05)', border: '1px solid rgba(232,189,140,0.15)' }}>
            <MapPin size={14} color="#E8BD8C" />
            <span style={{ fontSize: '0.8125rem', color: '#9E968F' }}>AI &amp; DS Department, VESIT · Chembur, Mumbai</span>
          </div>
        </div>
      </section>

      {/* ── Interactive Event Details Modal ─────────────────────────────────── */}
      <EventDetailModal
        event={selectedEvent}
        allEvents={EVENTS}
        onClose={() => setSelectedEvent(null)}
      />

      {/* ── Page Styles ─────────────────────────────────────────────────────── */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        /* Editorial Showcase Grid */
        .editorial-showcase-grid {
          display: grid;
          grid-template-columns: 1.05fr 1.25fr;
          align-items: center;
          gap: 48px;
          min-height: 640px;
        }

        /* Left Column */
        .editorial-left-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: space-between;
          min-height: 580px;
          z-index: 10;
        }

        .editorial-headline {
          display: flex;
          flex-direction: column;
          margin: 0 0 20px 0;
          line-height: 1.05;
          letter-spacing: -0.02em;
        }

        .editorial-headline-line {
          font-size: clamp(2.2rem, 3.8vw, 3.4rem);
          font-weight: 600;
          color: #F7F3EE;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }

        .editorial-headline-accent {
          font-size: clamp(2.4rem, 4.3vw, 3.8rem);
          font-weight: 400;
          color: #E8BD8C;
          line-height: 1.15;
          margin-top: 2px;
          letter-spacing: 0.01em;
          text-shadow: 0 2px 20px rgba(232, 189, 140, 0.25);
        }

        .editorial-active-event-block {
          margin: 0 0 24px 0;
          min-height: 110px;
        }

        .editorial-event-info {
          display: flex;
          flex-direction: column;
        }

        .editorial-event-badge-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
        }

        .editorial-category-tag {
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #E8BD8C;
        }

        .editorial-date-tag {
          font-size: 0.72rem;
          font-weight: 600;
          color: #FBBF24;
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.28);
          padding: 3px 9px;
          border-radius: 6px;
        }

        .editorial-event-title {
          font-size: clamp(2.2rem, 3.8vw, 2.9rem);
          font-weight: 800;
          color: #FFFFFF;
          margin: 0 0 8px 0;
          line-height: 1.12;
          letter-spacing: -0.018em;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.6);
        }

        .editorial-event-gist {
          font-size: 0.94rem;
          line-height: 1.6;
          color: #A39D96;
          max-width: 440px;
          margin: 0;
        }

        .editorial-cta-wrap {
          margin-bottom: 28px;
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .editorial-btn-explore {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 28px;
          border-radius: 999px;
          background: #EFE0D0;
          color: #12100E;
          font-size: 0.875rem;
          font-weight: 700;
          letter-spacing: 0.01em;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 24px rgba(239, 224, 208, 0.20);
          transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }

        .editorial-btn-explore:hover {
          background: #FAF3EC;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(239, 224, 208, 0.35);
        }

        .editorial-btn-gallery {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 26px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.07);
          color: #EDE8E1;
          font-size: 0.875rem;
          font-weight: 700;
          letter-spacing: 0.01em;
          border: 1px solid rgba(255, 255, 255, 0.16);
          cursor: pointer;
          backdrop-filter: blur(12px);
          transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .editorial-btn-gallery:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(232, 189, 140, 0.55);
          color: #FFFFFF;
          transform: translateY(-2px);
          box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
        }

        .editorial-bottom-nav {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .editorial-dots {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .editorial-dot {
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.20);
          border: none;
          padding: 0;
          cursor: pointer;
          transition: width 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
        }

        .editorial-dot.active {
          width: 26px;
          background: #E8BD8C;
          box-shadow: 0 0 10px rgba(232, 189, 140, 0.5);
        }

        .editorial-counter {
          font-size: 0.8rem;
          font-weight: 700;
          color: #7D746B;
          letter-spacing: 0.05em;
        }

        .editorial-counter-divider {
          margin: 0 4px;
          opacity: 0.4;
        }

        /* Right Column: 3D Stage */
        .editorial-right-col {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 640px;
          perspective: 1200px;
        }

        .carousel-3d-stage {
          position: relative;
          width: 100%;
          max-width: 680px;
          height: 630px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .carousel-card-layer {
          position: absolute;
          width: 410px;
          height: 610px;
          border-radius: 22px;
          transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
                      opacity 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
                      filter 0.5s ease;
          cursor: pointer;
          user-select: none;
        }

        /* 3D Layers */
        .layer-active {
          transform: translateX(0) scale(1) translateZ(60px);
          opacity: 1;
          z-index: 10;
        }

        .layer-active .carousel-card-inner {
          border-color: rgba(232, 189, 140, 0.55);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.9), 0 0 25px rgba(232, 189, 140, 0.22);
        }

        .layer-prev {
          transform: translateX(-145px) scale(0.88) translateZ(0px) rotateY(8deg);
          opacity: 0.65;
          z-index: 5;
        }

        .layer-next {
          transform: translateX(145px) scale(0.88) translateZ(0px) rotateY(-8deg);
          opacity: 0.65;
          z-index: 5;
        }

        .layer-far-prev {
          transform: translateX(-245px) scale(0.74) translateZ(-40px) rotateY(14deg);
          opacity: 0.30;
          z-index: 2;
          pointer-events: none;
        }

        .layer-far-next {
          transform: translateX(245px) scale(0.74) translateZ(-40px) rotateY(-14deg);
          opacity: 0.30;
          z-index: 2;
          pointer-events: none;
        }

        /* Card Inner */
        .carousel-card-inner {
          width: 100%;
          height: 100%;
          border-radius: 20px;
          overflow: hidden;
          background: #08090C;
          border: 1px solid rgba(255, 255, 255, 0.12);
          position: relative;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.65);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .carousel-card-image-wrap {
          position: absolute;
          inset: 0;
          z-index: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #07080A;
        }

        .carousel-card-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          display: block;
          filter: brightness(1) contrast(1.02);
        }

        /* Nav Buttons */
        .carousel-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(18, 18, 22, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #EDE8E1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 20;
          backdrop-filter: blur(12px);
          transition: all 0.2s ease;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
        }

        .carousel-nav-btn:hover {
          background: rgba(232, 189, 140, 0.20);
          border-color: #E8BD8C;
          color: #E8BD8C;
          transform: translateY(-50%) scale(1.08);
        }

        .carousel-nav-prev {
          left: 0;
        }

        .carousel-nav-next {
          right: 0;
        }

        .editorial-mobile-dots {
          display: none;
        }

        /* Mobile Responsive Styles (<= 860px) */
        @media (max-width: 860px) {
          .editorial-showcase-main {
            min-height: auto !important;
            padding-top: 96px !important;
            padding-bottom: 32px !important;
          }

          .editorial-showcase-grid {
            display: flex;
            flex-direction: column;
            gap: 0;
            min-height: auto;
          }

          .editorial-left-col {
            display: contents;
          }

          /* 1. Tagline / Headline on top */
          .editorial-headline {
            order: 1;
            align-items: center;
            text-align: center;
            margin-bottom: 12px;
          }

          .editorial-headline-line {
            font-size: clamp(1.8rem, 6.5vw, 2.6rem);
          }

          .editorial-headline-accent {
            font-size: clamp(2rem, 7.5vw, 2.9rem);
          }

          /* 2. Carousel Photo Stage directly below tagline */
          .editorial-right-col {
            order: 2;
            width: 100%;
            min-height: unset;
            margin: 8px 0 20px 0;
            flex-direction: column;
          }

          .carousel-3d-stage {
            max-width: 100%;
            height: 390px;
          }

          .carousel-card-layer {
            width: 255px;
            height: 365px;
          }

          .layer-prev {
            transform: translateX(-62px) scale(0.88) translateZ(0px) rotateY(6deg);
          }

          .layer-next {
            transform: translateX(62px) scale(0.88) translateZ(0px) rotateY(-6deg);
          }

          .layer-far-prev {
            transform: translateX(-110px) scale(0.74) translateZ(-40px);
          }

          .layer-far-next {
            transform: translateX(110px) scale(0.74) translateZ(-40px);
          }

          .carousel-nav-btn {
            width: 36px;
            height: 36px;
          }

          .carousel-nav-prev {
            left: 2px;
          }

          .carousel-nav-next {
            right: 2px;
          }

          .editorial-mobile-dots {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            margin-top: 14px;
          }

          /* 3. Event Details and Name below Carousel */
          .editorial-active-event-block {
            order: 3;
            min-height: auto;
            margin: 0 0 16px 0;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 0 8px;
          }

          .editorial-event-info {
            align-items: center;
            text-align: center;
          }

          .editorial-event-badge-row {
            justify-content: center;
            margin-bottom: 6px;
          }

          .editorial-event-title {
            font-size: clamp(1.75rem, 5.8vw, 2.3rem);
            text-align: center;
            margin: 0 0 6px 0;
          }

          .editorial-event-gist {
            font-size: 0.88rem;
            line-height: 1.55;
            text-align: center;
            max-width: 390px;
            margin: 0 auto;
          }

          /* 4. CTA Button */
          .editorial-cta-wrap {
            order: 4;
            margin: 0 0 28px 0;
            display: flex;
            justify-content: center;
          }

          .editorial-bottom-nav {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .carousel-3d-stage {
            height: 350px;
          }

          .carousel-card-layer {
            width: 225px;
            height: 330px;
          }

          .layer-prev {
            transform: translateX(-45px) scale(0.86);
          }

          .layer-next {
            transform: translateX(45px) scale(0.86);
          }
        }

        /* ── Filter Tab Bar Styles ─── */
        .events-filter-wrap {
          display: flex;
          align-items: stretch;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.09);
          background: rgba(12, 13, 17, 0.85);
          backdrop-filter: blur(16px);
          overflow: hidden;
          width: fit-content;
          max-width: 100%;
        }

        .events-filter-tab {
          flex: 1;
          padding: 13px 26px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(180, 172, 162, 0.75);
          background: transparent;
          border: none;
          border-left: 1px solid rgba(255, 255, 255, 0.07);
          cursor: pointer;
          white-space: nowrap;
          transition: color 0.2s ease, background 0.2s ease, border-left-color 0.2s ease;
          position: relative;
        }

        .events-filter-tab:first-child {
          border-left: none;
        }

        .events-filter-tab:hover:not(.active) {
          color: rgba(232, 189, 140, 0.75);
          background: rgba(232, 189, 140, 0.04);
        }

        .events-filter-tab.active {
          color: #EDE8E1;
          background: rgba(232, 189, 140, 0.06);
          border-left: 2px solid #C9A96E;
          box-shadow: inset 0 0 20px rgba(232, 189, 140, 0.04);
        }

        .events-filter-tab.active:first-child {
          border-left: 2px solid #C9A96E;
        }

        @media (max-width: 700px) {
          .events-filter-wrap {
            flex-direction: column;
            width: 100%;
          }
          .events-filter-tab {
            border-left: none;
            border-top: 1px solid rgba(255, 255, 255, 0.07);
            padding: 12px 20px;
            text-align: left;
          }
          .events-filter-tab:first-child {
            border-top: none;
          }
          .events-filter-tab.active {
            border-left: 3px solid #C9A96E;
            border-top: 1px solid rgba(255, 255, 255, 0.07);
          }
          .events-filter-tab.active:first-child {
            border-top: none;
          }
        }

        /* ── Flagship Card Animations ────────────────────────────────────────────── */
        @keyframes fs-ring-spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to   { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes fs-shimmer {
          0%   { transform: translateX(-120%) skewX(-18deg); }
          100% { transform: translateX(220%) skewX(-18deg); }
        }

        @keyframes fs-glow-pulse {
          0%, 100% {
            box-shadow:
              0 0 0 1.5px rgba(201,169,110,0.45),
              0 0 18px rgba(201,169,110,0.15),
              0 16px 48px rgba(0,0,0,0.7);
          }
          50% {
            box-shadow:
              0 0 0 2px rgba(232,189,140,0.85),
              0 0 36px rgba(201,169,110,0.50),
              0 16px 48px rgba(0,0,0,0.7);
          }
        }

        @keyframes fs-spark {
          0%, 100% { transform: scale(1);   opacity: 0.7; }
          50%       { transform: scale(1.8); opacity: 1;   }
        }

        @keyframes fs-badge-glow {
          0%, 100% { box-shadow: 0 0 6px rgba(201,169,110,0.4), 0 0 0 0 rgba(201,169,110,0); }
          50%       { box-shadow: 0 0 14px rgba(201,169,110,0.9), 0 0 0 5px rgba(201,169,110,0.12); }
        }

        /* Event card responsive spacing & alignment */
        .event-card-shell {
          padding: 22px 22px 20px;
          gap: 18px;
        }

        .event-card-poster-img {
          padding: 4px;
          transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .event-card-titlebar {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 2px 6px;
        }

        .event-card-title {
          position: relative;
          display: inline-block;
          font-size: clamp(1.05rem, 1.35vw, 1.3rem);
          line-height: 1.25;
          margin: 0;
          min-width: 0;
        }

        .event-card-title::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -3px;
          width: 100%;
          height: 1px;
          background: #DCC9A6;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        @media (hover: hover) {
          .event-card-shell:hover .event-card-poster-img {
            transform: scale(1.03);
          }

          .event-card-shell:hover .event-card-title::after {
            transform: scaleX(1);
          }
        }

        .event-card-shell:active {
          transform: scale(0.99);
        }

        @media (prefers-reduced-motion: reduce) {
          .event-card-poster-img,
          .event-card-title::after {
            transition: none !important;
          }
        }

        .event-card-arrow {
          width: 40px;
          height: 40px;
        }

        @media (max-width: 640px) {
          .event-card-shell {
            padding: 16px;
            gap: 14px;
          }

          .event-card-titlebar {
            padding: 2px 4px;
            gap: 10px;
          }

          .event-card-arrow {
            width: 36px;
            height: 36px;
          }
        }

        /* Card base */
        .flagship-card {
          background: linear-gradient(145deg, #0E0F14 0%, #12100C 100%);
          border: none;
          overflow: visible;
          animation: fs-glow-pulse 2.4s ease-in-out infinite;
        }

        .flagship-card:hover {
          box-shadow:
            0 0 0 2px rgba(232,189,140,0.85),
            0 0 40px rgba(201,169,110,0.45),
            0 28px 60px rgba(0,0,0,0.8);
        }

        /* Rotating conic-gradient border ring */
        .flagship-ring {
          position: absolute;
          inset: 0;
          z-index: 0;
          border-radius: inherit;
          overflow: hidden;
          pointer-events: none;
        }

        .flagship-ring::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            rgba(201, 169, 110, 0.0) 60deg,
            rgba(232, 189, 140, 0.65) 90deg,
            rgba(255, 210, 130, 0.85) 120deg,
            rgba(201, 169, 110, 0.0) 180deg,
            transparent 360deg
          );
          animation: fs-ring-spin 3s linear infinite;
        }

        /* Inner mask to only show ring at edges */
        .flagship-ring::after {
          content: '';
          position: absolute;
          inset: 2px;
          border-radius: 26px;
          background: linear-gradient(145deg, #0E0F14 0%, #12100C 100%);
        }

        /* Bright diagonal shimmer sweep */
        .flagship-shimmer-sweep {
          position: absolute;
          inset: 0;
          z-index: 2;
          border-radius: inherit;
          overflow: hidden;
          pointer-events: none;
        }

        .flagship-shimmer-sweep::after {
          content: '';
          position: absolute;
          top: -20%;
          left: 0;
          width: 55%;
          height: 140%;
          background: linear-gradient(
            110deg,
            transparent 20%,
            rgba(255, 215, 140, 0.14) 45%,
            rgba(255, 235, 170, 0.22) 50%,
            rgba(255, 215, 140, 0.14) 55%,
            transparent 80%
          );
          animation: fs-shimmer 2.8s ease-in-out infinite;
          animation-delay: 0.4s;
        }

        /* Pulsing bottom edge glow */
        @keyframes fs-bottom-glow-pulse {
          0%, 100% { opacity: 0.4; filter: blur(8px); }
          50%       { opacity: 0.9; filter: blur(10px); }
        }

        .flagship-bottom-glow {
          position: absolute;
          bottom: -8px;
          left: 10%;
          right: 10%;
          height: 24px;
          z-index: 0;
          border-radius: 50%;
          pointer-events: none;
          background: radial-gradient(ellipse at 50% 100%, rgba(201,169,110,0.85), transparent 70%);
          animation: fs-bottom-glow-pulse 2.4s ease-in-out infinite;
        }

        /* Corner sparkle dots */
        .flagship-spark {
          position: absolute;
          z-index: 20;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #F5D27A;
          box-shadow: 0 0 6px 3px rgba(245, 210, 122, 0.7);
          pointer-events: none;
          animation: fs-spark 1.8s ease-in-out infinite;
        }

        .flagship-spark-tl {
          top: 12px;
          left: 12px;
          animation-delay: 0s;
        }

        .flagship-spark-tr {
          top: 12px;
          right: 12px;
          animation-delay: 0.9s;
        }

        /* Badge */
        .flagship-badge {
          position: absolute;
          top: 26px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 25;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 5px 14px;
          border-radius: 999px;
          background: rgba(8, 6, 2, 0.88);
          border: 1px solid rgba(201, 169, 110, 0.65);
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #E8BD6E;
          backdrop-filter: blur(12px);
          white-space: nowrap;
          animation: fs-badge-glow 2.4s ease-in-out infinite;
        }
      `}</style>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
