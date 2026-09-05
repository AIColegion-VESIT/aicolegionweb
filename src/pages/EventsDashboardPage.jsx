// src/pages/EventsDashboardPage.jsx
// Premium Editorial Event Carousel & Showcase
// Inspired by high-end technology & design publications
// Preserves brand identity, existing event data, navigation, and typography

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import SparkChamber from '../components/SparkChamber';
import {
  ArrowRight, Calendar, Clock, MapPin,
  Users, Database, FileText, Laptop, ExternalLink,
  ChevronLeft, ChevronRight, ImageIcon, Bot,
  Code, BookOpen, Trophy, Zap, Network, Brain,
  Sparkles, Star, Monitor, Target, X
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

// ─── All Events Data (enriched & preserved) ───────────────────────────────────
const EVENTS = [
  {
    id: 'mind-mesh',
    status: 'past',
    dateBadge: '20th & 21st August 2025',
    monthLabel: 'AUGUST · 2025',
    title: 'Mind Mesh',
    subtitle: 'AI MEMORY ENGINE WORKSHOP',
    category: 'The RAG Workshop',
    shortDesc: 'Agentic RAG, vector databases, and real-world memory pipelines.',
    description: 'A hands-on workshop on Agentic RAG where participants explored RAG concepts, embeddings, vector databases, and built real-world projects with PDF loaders, retrievers, live chat systems, and collaborative AI agents for complex tasks.',
    features: [
      { icon: Laptop,   label: 'Hands-on Learning',      color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Users,    label: 'AI Agents & RAG',         color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Database, label: 'Real-world Projects',     color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: FileText, label: 'PDF Loaders & Retrieval', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users,  value: '215+',   label: 'Participants' },
      { icon: Clock,  value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Online', label: 'Mode' },
    ],
    quote: 'From documents to intelligent conversations — building memory for AI.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: '/events/mind-mesh-poster.png', fallback: 'https://images.unsplash.com/photo-1677442136019-21780ecad979?w=1200&auto=format&fit=crop&q=80', alt: 'Mind Mesh Poster', caption: 'Official Poster' },
      { url: '/events/mind-mesh-photo.png', fallback: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&auto=format&fit=crop&q=80', alt: 'Live Session', caption: 'Live Session' },
    ],
  },
  {
    id: 'nvidia-fundamentals',
    status: 'past',
    dateBadge: 'Mid 2025',
    monthLabel: 'MID · 2025',
    title: 'NVIDIA DL Fundamentals',
    subtitle: 'DEEP LEARNING CERTIFICATION WORKSHOP',
    category: 'NVIDIA Workshop',
    shortDesc: 'CNNs, PyTorch, transfer learning, and official certification.',
    description: 'Held with the AI & DS Department, this NVIDIA-certified workshop for TE AI & DS students covered deep learning concepts, CNNs, PyTorch, transfer learning, and NLP. Students built a hands-on fruit classification project and earned recognized certification.',
    features: [
      { icon: Brain,    label: 'Deep Learning',     color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Network,  label: 'CNNs & PyTorch',    color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Zap,      label: 'Transfer Learning', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: BookOpen, label: 'NLP Foundations',   color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users,  value: '60+',    label: 'Students' },
      { icon: Clock,  value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Lab',    label: 'Mode' },
    ],
    quote: 'From pixels to predictions — mastering the art of deep learning with NVIDIA.',
    attribution: "AI Colegion × NVIDIA '25",
    images: [
      { url: '/events/nvidia-deep-learning-poster.jpg', alt: 'NVIDIA Fundamentals of Deep Learning Workshop Poster', caption: 'Workshop Poster' },
      { url: '/events/nvidia-deep-learning-session.png', alt: 'NVIDIA Deep Learning Session with Prof. Sangeeta Oswal', caption: 'Online Session' },
    ],
  },
  {
    id: 'hack-ai-thon-3',
    status: 'past',
    dateBadge: 'March 2025',
    monthLabel: 'MARCH · 2025',
    title: 'Hack-AI-Thon 3.0',
    subtitle: 'AI / ML HACKATHON 3.0',
    category: 'Hackathon 3.0',
    shortDesc: 'Avatar AI systems, ERP bots, prototype sprints, and jury rounds.',
    description: 'An AI/ML hackathon with two advanced tracks: The AI Entity Awakens — real-time voice, text, and avatar interaction — and The AI Sentinel of Knowledge — ERP-integrated intelligent knowledge bots. Teams competed across abstract, prototype, and jury presentation rounds.',
    features: [
      { icon: Trophy,   label: 'Competitive Track',    color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Bot,      label: 'Avatar AI Systems',    color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Network,  label: 'ERP Bot Integration',  color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Code,     label: 'Prototype to Deploy',  color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users,  value: '80+',    label: 'Teams' },
      { icon: Clock,  value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Offline', label: 'Mode' },
    ],
    quote: 'Build it, break it, iterate — the spirit of Hack-AI-Thon lives in every commit.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: '/events/hack-ai-thon-3-poster.jpg', alt: 'HACK-AI-THON 3.0 Poster', caption: 'Event Poster' },
      { url: '/events/hack-ai-thon-3-presentation.png', alt: 'HACK-AI-THON 3.0 Jury Presentation', caption: 'Jury Presentation' },
    ],
  },
  {
    id: 'skill-development-program',
    status: 'past',
    dateBadge: 'February 2025',
    monthLabel: 'FEBRUARY · 2025',
    title: 'Skill Dev Program',
    subtitle: 'FLUTTER & SUPABASE MOBILE BOOTCAMP',
    category: 'Flutter & Supabase',
    shortDesc: 'Mobile app UI/UX design, Supabase backend, and full-stack deploy.',
    description: 'A two-day mobile app development workshop covering Flutter UI/UX design and Supabase backend integration. Students built a fully functional expense tracker from scratch, learning the complete process from design to deployment of scalable mobile apps.',
    features: [
      { icon: Monitor,  label: 'Flutter UI/UX',     color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Database, label: 'Supabase Backend',  color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Zap,      label: 'Mobile App Build',  color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Code,     label: 'Full-Stack Deploy', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users,  value: '70+',    label: 'Participants' },
      { icon: Clock,  value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Hybrid', label: 'Mode' },
    ],
    quote: 'From idea to app in two days — the power of modern mobile development stacks.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: '/events/skill-dev-program-poster.png', alt: 'Skill Development Program Flutter Poster', caption: 'Event Poster' },
      { url: '/events/skill-dev-program-workshop.png', alt: 'Skill Development Program Workshop Session', caption: 'Workshop Session' },
    ],
  },
  {
    id: 'winter-school',
    status: 'past',
    dateBadge: 'January 2025',
    monthLabel: 'JANUARY · 2025',
    title: 'Winter School',
    subtitle: 'ML FOUNDATIONS BOOTCAMP',
    category: 'ML Foundation',
    shortDesc: 'Machine learning fundamentals, regression, clustering, and certs.',
    description: "A two-day Machine Learning workshop covering Regression, Classification, and Clustering through hands-on projects: laptop price prediction and a Spotify song recommender. Beginner-friendly, certified sessions that built confidence in building and deploying ML models.",
    features: [
      { icon: Brain,  label: 'ML Fundamentals',   color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Target, label: 'Regression & Class.', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Zap,    label: 'Clustering Methods', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Star,   label: 'Certified Completion', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users,  value: '100+',   label: 'Participants' },
      { icon: Clock,  value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Online', label: 'Mode' },
    ],
    quote: 'Machine learning begins with asking the right questions — Winter School taught us how.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: '/events/winter-school-poster.png', alt: 'Winter School ML Workshop Poster', caption: 'Event Poster' },
      { url: '/events/winter-school-session.png', alt: 'Winter School CrewAI & ML Session', caption: 'Workshop Session' },
    ],
  },
  {
    id: 'clash-of-coders',
    status: 'past',
    dateBadge: 'January 2025',
    monthLabel: 'JANUARY · 2025',
    title: 'Clash of Coders',
    subtitle: 'DSA CODING CONTEST ON HACKERRANK',
    category: 'DSA Coding Contest',
    shortDesc: 'Competitive problem-solving arena and HackerRank challenges.',
    description: 'A competitive DSA coding contest on HackerRank for AI & DS students, strengthening problem-solving, DSA fundamentals, and interview preparation. Easy-to-medium challenges in a competitive arena, with Certificates of Achievement for top performers.',
    features: [
      { icon: Code,    label: 'DSA Challenges',    color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Trophy,  label: 'Competitive Arena', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Zap,     label: 'HackerRank',        color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Star,    label: 'Certifications',    color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users,  value: '120+',    label: 'Participants' },
      { icon: Clock,  value: '3 Hours', label: 'Duration' },
      { icon: MapPin, value: 'Online',  label: 'Mode' },
    ],
    quote: 'Code sharp, think sharper — every problem solved is a skill unlocked.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: '/events/clash-of-coders-poster.png', alt: 'Clash of Coders DSA Contest Poster', caption: 'Event Poster' },
      { url: '/events/clash-of-coders-platform.png', alt: 'Clash of Coders on HackerRank', caption: 'HackerRank Platform' },
    ],
  },
  {
    id: 'virtual-minds',
    status: 'past',
    dateBadge: 'October 2024',
    monthLabel: 'OCTOBER · 2024',
    title: 'Virtual Minds',
    subtitle: 'AI AGENT DEVELOPMENT WORKSHOP',
    category: 'AI Agent Workshop',
    shortDesc: 'Crew AI, multi-LLM workflows, and practical agent deployment.',
    description: "Participants explored AI agent fundamentals, Crew AI, and how agents differ from conversational AI. Through hands-on projects with multiple LLMs and tools, attendees gained practical experience building real-world AI agent pipelines and applications.",
    features: [
      { icon: Bot,     label: 'AI Agent Design',  color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Network, label: 'Crew AI Systems',  color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Brain,   label: 'Multi-LLM Build',  color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Zap,     label: 'Real-world Deploy', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users,  value: '80+',   label: 'Participants' },
      { icon: Clock,  value: '1 Day', label: 'Duration' },
      { icon: MapPin, value: 'Online', label: 'Mode' },
    ],
    quote: 'Virtual minds, real impact — AI agents are not the future, they are the now.',
    attribution: "AI Colegion Events '24",
    images: [
      { url: '/events/virtual-minds-poster.png', alt: 'Virtual Minds AI Agent Development Workshop Poster', caption: 'Workshop Poster' },
      { url: '/events/virtual-minds-lab.png', alt: 'Virtual Minds Workshop Lab Session', caption: 'Lab Session' },
    ],
  },
  {
    id: 'success-diaries',
    status: 'past',
    dateBadge: 'September 2024',
    monthLabel: 'SEPTEMBER · 2024',
    title: 'Success Diaries',
    subtitle: 'CAREER GUIDANCE & ROADMAP SESSION',
    category: 'Career Guidance',
    shortDesc: 'GSoC, GATE, placement roadmaps, and resume strategies.',
    description: 'An interactive guidance session with final-year speakers sharing career paths: GSoC, GATE, and placements. Participants gained resume strategies, portfolio building tips, and interview preparation through a highly engaging Q&A with senior students and alumni.',
    features: [
      { icon: Target,   label: 'Career Roadmaps',  color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: BookOpen, label: 'GSoC & GATE Paths', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Star,     label: 'Portfolio Building', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Users,    label: 'Peer Networking',   color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users,  value: '150+',    label: 'Participants' },
      { icon: Clock,  value: '3 Hours', label: 'Duration' },
      { icon: MapPin, value: 'Offline', label: 'Mode' },
    ],
    quote: 'Success leaves clues — every story shared here is a map for those who follow.',
    attribution: "AI Colegion Events '24",
    images: [
      { url: '/events/success-diaries-poster.jpg', alt: 'Success Diaries Career Guidance Poster', caption: 'Event Poster' },
      { url: '/events/success-diaries-auditorium.png', alt: 'Success Diaries Auditorium Speaker Session', caption: 'Auditorium Session' },
    ],
  },
];

// ─── Event Details Modal ──────────────────────────────────────────────────────
const EventDetailModal = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[2000] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D0D11] border border-white/10 text-[#F1EDE8] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.9)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close details"
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>

          {/* Date & Category */}
          <div className="flex items-center gap-2.5 flex-wrap mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#FBBF24]">
              <Calendar size={12} />
              {event.dateBadge}
            </span>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#A8998A]">
              {event.category}
            </span>
          </div>

          {/* Title */}
          <h2
            style={{ fontFamily: '"Pacifico", "Yellowtail", "Damion", cursive' }}
            className="text-3xl sm:text-4xl font-normal text-white mb-2 leading-tight"
          >
            {event.title}
          </h2>
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#E8BD8C] mb-4">
            {event.subtitle}
          </p>

          {/* Event Image */}
          <div className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden bg-black/60 border border-white/10 mb-6">
            <SafeImg
              src={event.images[0]?.url}
              fallback={event.images[0]?.fallback}
              alt={event.title}
              className="w-full h-full object-contain bg-[#08080A]"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4">
              <p className="text-xs font-medium text-white/90">{event.images[0]?.caption || event.title}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed mb-6">
            {event.description}
          </p>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
            {event.features.map(({ icon: Icon, label, color, bg }) => (
              <div
                key={label}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: bg, border: `1px solid ${color}33` }}
                >
                  <Icon size={16} color={color} />
                </div>
                <span className="text-xs font-semibold text-white/90">{label}</span>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] mb-6">
            {event.stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center flex-1">
                <p className="text-base sm:text-lg font-bold text-white">{value}</p>
                <p className="text-[10px] tracking-wider uppercase font-semibold text-[#A8998A]">{label}</p>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ─── Main Editorial Events Showcase ───────────────────────────────────────────
export default function EventsDashboardPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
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
      {/* Subtle atmospheric spark chamber background */}
      <SparkChamber bgColor="#07080A" opacity={0.35} blur="3px" />

      {/* ── Main Editorial Showcase Hero ───────────────────────────────────── */}
      <main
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
              {/* Eyebrow */}
              <div className="editorial-eyebrow">
                <span>EVENTS</span>
              </div>

              {/* Large Headline */}
              <h1 className="editorial-headline">
                <span className="editorial-headline-line">People.</span>
                <span className="editorial-headline-line">Ideas.</span>
                <span
                  className="editorial-headline-accent"
                  style={{ fontFamily: '"Pacifico", "Yellowtail", "Damion", cursive' }}
                >
                  Real Moments.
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

              {/* Primary Action Button: "View More" -> Opens In-Depth Popup */}
              <div className="editorial-cta-wrap">
                <button
                  onClick={() => setSelectedEvent(activeEvent)}
                  className="editorial-btn-explore"
                  aria-label={`View details for ${activeEvent.title}`}
                >
                  <span>View More</span>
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
                      className={`carousel-card-layer ${
                        isActive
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

      {/* ── Secondary Archive: Full Timeline Details (Connected Below) ─────── */}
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
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#E8BD8C' }}>
            COMPLETE TIMELINE
          </span>
          <h2
            style={{
              fontFamily: '"Pacifico", "Yellowtail", "Damion", cursive',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 400,
              color: '#FFFFFF',
              marginTop: '6px',
            }}
          >
            All Workshops &amp; Hackathons
          </h2>
        </div>

        {/* Timeline Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {EVENTS.map((evt, i) => (
            <Glass
              key={evt.id}
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '20px',
                transition: 'transform 0.25s ease, border-color 0.25s ease',
              }}
              className="hover:border-[#E8BD8C]/40 hover:-translate-y-1 cursor-pointer"
              onClick={() => setSelectedEvent(evt)}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#FBBF24', background: 'rgba(245,158,11,0.10)', border: '1px solid rgba(245,158,11,0.25)', padding: '4px 10px', borderRadius: '6px' }}>
                    {evt.dateBadge}
                  </span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94A3B8' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '6px' }}>
                  {evt.title}
                </h3>
                <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#E8BD8C', marginBottom: '12px' }}>
                  {evt.subtitle}
                </p>
                <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '18px' }}>
                  {evt.shortDesc || evt.description}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748B' }}>{evt.stats[0]?.value} {evt.stats[0]?.label}</span>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#E8BD8C', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  View Details <ArrowRight size={13} />
                </span>
              </div>
            </Glass>
          ))}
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
        onClose={() => setSelectedEvent(null)}
      />

      {/* ── Page Styles ─────────────────────────────────────────────────────── */}
      <style>{`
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
          min-height: 610px;
          z-index: 10;
        }

        .editorial-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #A39688;
          margin-bottom: 12px;
        }

        .editorial-headline {
          display: flex;
          flex-direction: column;
          margin: 0 0 16px 0;
          line-height: 1.05;
          letter-spacing: -0.02em;
        }

        .editorial-headline-line {
          font-size: clamp(2.8rem, 5.2vw, 4.8rem);
          font-weight: 600;
          color: #F7F3EE;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }

        .editorial-headline-accent {
          font-size: clamp(3rem, 5.6vw, 5.2rem);
          font-weight: 400;
          color: #E8BD8C;
          line-height: 1.15;
          margin-top: 2px;
          letter-spacing: 0.01em;
          text-shadow: 0 2px 20px rgba(232, 189, 140, 0.25);
        }

        .editorial-active-event-block {
          margin: 8px 0 20px 0;
          min-height: 96px;
        }

        .editorial-event-info {
          display: flex;
          flex-direction: column;
        }

        .editorial-event-badge-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
        }

        .editorial-category-tag {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #E8BD8C;
        }

        .editorial-date-tag {
          font-size: 0.68rem;
          font-weight: 600;
          color: #FBBF24;
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.28);
          padding: 2px 8px;
          border-radius: 6px;
        }

        .editorial-event-title {
          font-size: clamp(1.4rem, 2.5vw, 2rem);
          font-weight: 700;
          color: #FFFFFF;
          margin: 0 0 6px 0;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }

        .editorial-event-gist {
          font-size: 0.88rem;
          line-height: 1.6;
          color: #9E968F;
          max-width: 440px;
          margin: 0;
        }

        .editorial-cta-wrap {
          margin-bottom: 28px;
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
          min-height: 600px;
          perspective: 1200px;
        }

        .carousel-3d-stage {
          position: relative;
          width: 100%;
          max-width: 660px;
          height: 580px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .carousel-card-layer {
          position: absolute;
          width: 390px;
          height: 560px;
          border-radius: 20px;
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
          .editorial-showcase-grid {
            grid-template-columns: 1fr;
            gap: 36px;
            min-height: auto;
          }

          .editorial-left-col {
            align-items: center;
            text-align: center;
          }

          .editorial-eyebrow {
            margin-bottom: 12px;
          }

          .editorial-headline {
            align-items: center;
            margin-bottom: 16px;
          }

          .editorial-description {
            max-width: 400px;
            margin-bottom: 24px;
          }

          .editorial-cta-wrap {
            margin-bottom: 24px;
          }

          .editorial-bottom-nav {
            display: none;
          }

          .editorial-right-col {
            width: 100%;
            min-height: 480px;
            flex-direction: column;
          }

          .carousel-3d-stage {
            max-width: 100%;
            height: 470px;
          }

          .carousel-card-layer {
            width: 275px;
            height: 435px;
          }

          .layer-prev {
            transform: translateX(-75px) scale(0.88) translateZ(0px) rotateY(6deg);
          }

          .layer-next {
            transform: translateX(75px) scale(0.88) translateZ(0px) rotateY(-6deg);
          }

          .layer-far-prev {
            transform: translateX(-130px) scale(0.74) translateZ(-40px);
          }

          .layer-far-next {
            transform: translateX(130px) scale(0.74) translateZ(-40px);
          }

          .carousel-nav-btn {
            width: 38px;
            height: 38px;
          }

          .carousel-nav-prev {
            left: 4px;
          }

          .carousel-nav-next {
            right: 4px;
          }

          .editorial-mobile-dots {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            margin-top: 24px;
          }
        }

        @media (max-width: 480px) {
          .carousel-3d-stage {
            height: 420px;
          }

          .carousel-card-layer {
            width: 245px;
            height: 390px;
          }

          .layer-prev {
            transform: translateX(-55px) scale(0.86);
          }

          .layer-next {
            transform: translateX(55px) scale(0.86);
          }
        }
      `}</style>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
