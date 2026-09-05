// src/pages/EventsDashboardPage.jsx
// Full-page scrollable Event Timeline Dashboard
// GSAP ScrollTrigger animations · Glassmorphism · Neon-cyan + Electric-purple

import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import SparkChamber from '../components/SparkChamber';
import {
  ArrowLeft, ArrowRight, Calendar, Clock, MapPin,
  Users, Database, FileText, Laptop, ExternalLink,
  ChevronLeft, ChevronRight, ImageIcon, Bot,
  Code, BookOpen, Trophy, Zap, Network, Brain,
  Sparkles, Star, Monitor, Target,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── Utility ──────────────────────────────────────────────────────────────────
const Glass = ({ children, style = {}, ...rest }) => (
  <div
    style={{
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.08)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderRadius: '14px',
      ...style,
    }}
    {...rest}
  >
    {children}
  </div>
);

const SafeImg = ({ src, fallback, alt, style }) => {
  const [s, setS] = useState(src);
  useEffect(() => { setS(src); }, [src]);
  return (
    <img
      src={s} alt={alt} style={style}
      onError={() => { if (fallback && s !== fallback) setS(fallback); }}
    />
  );
};

// ─── All Events Data (enriched) ───────────────────────────────────────────────
const EVENTS = [
  {
    id: 'mind-mesh',
    status: 'past',
    dateBadge: '20th & 21st August 2025',
    monthLabel: 'AUGUST · 2025',
    title: 'Mind Mesh',
    subtitle: 'AI MEMORY ENGINE WORKSHOP',
    category: 'The RAG Workshop',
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

// ─── Carousel per-event ───────────────────────────────────────────────────────
const EventCarousel = ({ images }) => {
  const [idx, setIdx] = useState(0);
  const imgWrapRef = useRef(null);
  const total = images.length;

  const go = (next) => {
    const el = imgWrapRef.current;
    if (el) el.style.opacity = '0';
    setTimeout(() => {
      setIdx((next + total) % total);
      if (el) el.style.opacity = '1';
    }, 200);
  };

  const cur = images[idx];
  return (
    <Glass className="event-carousel-card" style={{ padding: '22px', borderRadius: '22px', background: 'rgba(12, 12, 12, 0.75)', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', flexDirection: 'column', height: '100%', minHeight: '520px', justifyContent: 'space-between', boxSizing: 'border-box' }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ImageIcon size={15} color="#FBBF24" />
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F1F5F9', letterSpacing: '0.03em' }}>Event Gallery</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 600 }}>{idx + 1} / {total}</span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => go(idx - 1)} aria-label="Previous image"
              style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#94A3B8', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.15)'; e.currentTarget.style.color = '#FBBF24'; e.currentTarget.style.borderColor = 'rgba(245,158,11,0.40)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; }}
            ><ChevronLeft size={16} /></button>
            <button
              onClick={() => go(idx + 1)} aria-label="Next image"
              style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(245,158,11,0.14)', border: '1px solid rgba(245,158,11,0.38)', color: '#FBBF24', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(245,158,11,0.22)', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.25)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(245,158,11,0.45)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.14)'; e.currentTarget.style.boxShadow = '0 0 10px rgba(245,158,11,0.22)'; }}
            ><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {/* Image Container */}
      <div
        ref={imgWrapRef}
        className="event-carousel-img-wrap"
        style={{
          borderRadius: '16px',
          overflow: 'hidden',
          position: 'relative',
          flex: 1,
          minHeight: '430px',
          background: 'radial-gradient(ellipse at center, rgba(22,22,22,0.85) 0%, rgba(8,8,8,0.98) 100%)',
          transition: 'opacity 0.2s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SafeImg
          src={cur.url}
          fallback={cur.fallback}
          alt={cur.alt}
          style={{ width: '100%', height: '100%', maxHeight: '490px', objectFit: 'contain', display: 'block' }}
        />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(8,8,8,0.94) 0%, rgba(8,8,8,0.5) 60%, transparent 100%)', padding: '24px 18px 14px' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'rgba(241,245,249,0.92)', letterSpacing: '0.03em' }}>{cur.caption}</span>
        </div>
      </div>

      {/* Dots */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '16px' }}>
        {images.map((_, i) => (
          <button
            key={i} onClick={() => go(i)} aria-label={`Image ${i + 1}`}
            style={{ width: i === idx ? '24px' : '7px', height: '7px', borderRadius: '999px', background: i === idx ? '#F59E0B' : 'rgba(255,255,255,0.18)', border: 'none', cursor: 'pointer', padding: 0, transition: 'width 0.3s ease, background 0.3s ease', boxShadow: i === idx ? '0 0 8px rgba(245,158,11,0.65)' : 'none' }}
          />
        ))}
      </div>
    </Glass>
  );
};

// ─── Single Event Section ──────────────────────────────────────────────────────
const EventSection = ({ event, isFirst, isLast }) => {
  const [isRevealed, setIsRevealed] = useState(isFirst);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (isRevealed) return; // Persistent: once revealed, stays revealed permanently

    const el = sectionRef.current;
    if (!el) return;

    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsRevealed(true);
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.10,
          rootMargin: '0px 0px -30px 0px',
        }
      );

      observer.observe(el);

      return () => {
        observer.disconnect();
      };
    } else {
      setIsRevealed(true);
    }
  }, [isRevealed]);

  const isUpcoming = event.status === 'upcoming';

  return (
    <section
      ref={sectionRef}
      className={`event-section-row ${isFirst ? 'event-section-first' : ''}`}
      style={{
        minHeight: isFirst ? 'auto' : '100vh',
        alignItems: 'stretch',
        maxWidth: '1380px',
        margin: '0 auto',
        padding: isFirst ? '16px 40px 56px' : '56px 40px',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      {/* ── MOBILE TIMELINE HEADER (Visible only on mobile/tablet) ────── */}
      <div className="event-mobile-header" style={{ display: 'none', flexDirection: 'column', alignItems: 'flex-start', gap: '8px', width: '100%', marginBottom: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#F59E0B', boxShadow: '0 0 10px rgba(245,158,11,0.85)', flexShrink: 0 }} />
          <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#FBBF24', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            {event.monthLabel}
          </span>
        </div>
      </div>

      {/* ── LEFT / MAIN: Event Detail Card ──────────────────────────── */}
      <div
        className="event-left-card"
        style={{
          minWidth: 0,
          paddingRight: '32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '18px',
          opacity: isRevealed ? 1 : 0,
          transform: isRevealed ? 'translateX(0)' : 'translateX(-30px)',
          transition: 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: 'opacity, transform',
        }}
      >
        {/* Date badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 14px', borderRadius: '8px', border: '1.5px solid rgba(245,158,11,0.40)', background: 'rgba(245,158,11,0.08)', fontSize: '0.75rem', fontWeight: 600, color: '#FBBF24' }}>
            <Calendar size={12} color="#FBBF24" />
            {event.dateBadge}
          </div>
          {isUpcoming && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 13px', borderRadius: '999px', background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.35)', fontSize: '0.7rem', fontWeight: 700, color: '#FBBF24' }}>
              <Sparkles size={11} />
              Coming Soon
            </div>
          )}
        </div>

        {/* Title */}
        <div>
          <h2
            className="event-title-heading"
            style={{
              fontSize: 'clamp(2.4rem, 4.2vw, 4rem)',
              fontFamily: '"Pacifico", "Yellowtail", "Damion", cursive',
              fontWeight: 400,
              letterSpacing: '0.01em',
              lineHeight: 1.15,
              margin: 0,
              color: '#FFFFFF',
              textShadow: '0 2px 14px rgba(0, 0, 0, 0.9)',
            }}
          >
            {event.title}
          </h2>
          <p style={{ marginTop: '8px', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.22em', color: 'rgba(245,158,11,0.85)', textTransform: 'uppercase' }}>
            {event.subtitle}
          </p>
        </div>

        {/* Description */}
        <p style={{ fontSize: '0.875rem', color: '#94A3B8', lineHeight: 1.72, maxWidth: '480px', margin: 0, textShadow: '0 1px 6px rgba(0,0,0,0.8)' }}>
          {event.description}
        </p>

        {/* Feature chips */}
        <div className="event-features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
          {event.features.map(({ icon: Icon, label, color, bg }, fi) => (
            <div
              key={label}
              style={{
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '11px',
                borderRadius: '12px',
                background: 'rgba(14, 14, 14, 0.80)',
                border: '1px solid rgba(255, 255, 255, 0.10)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                cursor: 'default',
                transition: 'background 0.2s, border-color 0.2s, opacity 0.5s ease, transform 0.5s ease',
                transitionDelay: isRevealed ? `${0.1 + fi * 0.06}s` : '0s',
                opacity: isRevealed ? 1 : 0,
                transform: isRevealed ? 'translateY(0)' : 'translateY(14px)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(24, 24, 24, 0.92)'; e.currentTarget.style.borderColor = color; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(14, 14, 14, 0.80)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.10)'; }}
            >
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: bg, border: `1px solid ${color}44` }}>
                <Icon size={16} color={color} />
              </div>
              <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#F1F5F9', lineHeight: 1.3 }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div
          className="event-stats-bar"
          style={{
            padding: '15px 22px',
            borderRadius: '13px',
            background: 'rgba(14, 14, 14, 0.82)',
            border: '1px solid rgba(255, 255, 255, 0.10)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            opacity: isRevealed ? 1 : 0,
            transform: isRevealed ? 'translateY(0)' : 'translateY(14px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
            transitionDelay: isRevealed ? '0.3s' : '0s',
          }}
        >
          <div className="event-stats-inner" style={{ display: 'flex', alignItems: 'center' }}>
            {event.stats.map(({ icon: Icon, value, label }, si) => (
              <div key={label} className="event-stat-item" style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, borderRight: si < event.stats.length - 1 ? '1px solid rgba(255,255,255,0.10)' : 'none', paddingRight: si < event.stats.length - 1 ? '16px' : 0, paddingLeft: si > 0 ? '16px' : 0 }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={14} color="#FBBF24" />
                </div>
                <div>
                  <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF', margin: 0, lineHeight: 1 }}>{value}</p>
                  <p style={{ fontSize: '0.62rem', color: '#94A3B8', margin: 0, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="event-btn-group" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <a
            href="#"
            className="event-btn-primary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '11px 24px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              color: '#080808',
              fontWeight: 700,
              fontSize: '0.8125rem',
              textDecoration: 'none',
              letterSpacing: '0.02em',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 2px 14px rgba(245, 158, 11, 0.30)',
              transition: 'background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(245, 158, 11, 0.45)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)';
              e.currentTarget.style.boxShadow = '0 2px 14px rgba(245, 158, 11, 0.30)';
            }}
          >
            View Gallery <ArrowRight size={14} />
          </a>
          <button
            className="event-btn-secondary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '11px 22px',
              borderRadius: '11px',
              background: 'rgba(14, 14, 14, 0.80)',
              border: '1px solid rgba(245, 158, 11, 0.25)',
              color: '#F1F5F9',
              fontWeight: 600,
              fontSize: '0.8125rem',
              cursor: 'pointer',
              transition: 'background 0.2s ease, border-color 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(245, 158, 11, 0.12)'; e.currentTarget.style.borderColor = 'rgba(245, 158, 11, 0.50)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(14, 14, 14, 0.80)'; e.currentTarget.style.borderColor = 'rgba(245, 158, 11, 0.25)'; }}
          >
            <FileText size={14} /> Event Resources
          </button>
        </div>
      </div>

      {/* ── CENTER: Desktop Spine (Hidden on mobile) ────────────────── */}
      <div className="event-spine-col" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', width: '48px', minWidth: '48px' }}>
        {/* Full-height spine behind everything - ALWAYS continuously visible and centered */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: 0, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '2px',
          background: 'rgba(245, 158, 11, 0.30)',
          zIndex: 0,
        }} />
        {/* Content centered on spine */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', position: 'relative', zIndex: 1 }}>
          {/* Month label */}
          <span
            style={{
              fontSize: '0.55rem',
              fontWeight: 800,
              color: '#FBBF24',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              textAlign: 'center',
              lineHeight: 1.3,
              whiteSpace: 'nowrap',
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? 'translateY(0)' : 'translateY(-8px)',
              transition: 'opacity 0.5s ease, transform 0.5s ease',
            }}
          >
            {event.monthLabel}
          </span>
          {/* Glowing node */}
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              background: '#F59E0B',
              boxShadow: '0 0 0 3px rgba(245,158,11,0.22), 0 0 18px rgba(245,158,11,0.85)',
              flexShrink: 0,
              position: 'relative',
              opacity: isRevealed ? 1 : 0.4,
              transform: isRevealed ? 'scale(1)' : 'scale(0.6)',
              transition: 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <div className="etd-pulse" style={{ position: 'absolute', inset: '-5px', borderRadius: '50%', border: '1.5px solid rgba(245,158,11,0.45)' }} />
          </div>
        </div>
      </div>

      {/* ── RIGHT: Image Gallery (Moves below info on mobile) ────────── */}
      <div
        className="event-gallery-col"
        style={{
          minWidth: 0,
          paddingLeft: '32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          opacity: isRevealed ? 1 : 0,
          transform: isRevealed ? 'translateX(0)' : 'translateX(30px)',
          transition: 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: 'opacity, transform',
        }}
      >
        <EventCarousel images={event.images} />
      </div>

      {/* ── MOBILE SECTION CONNECTOR LINE (Between events on mobile) ─── */}
      {!isLast && (
        <div className="event-mobile-divider" style={{ display: 'none', justifyContent: 'center', width: '100%', marginTop: '24px' }}>
          <div style={{ width: '2px', height: '36px', background: 'linear-gradient(to bottom, rgba(245,158,11,0.4), rgba(245,158,11,0.1))' }} />
        </div>
      )}
    </section>
  );
};

// ─── Main Dashboard Page ──────────────────────────────────────────────────────
export default function EventsDashboardPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#060606', color: '#E2E8F0', overflowX: 'hidden', position: 'relative' }}>
      {/* Spark Chamber Particle Canvas Background */}
      <SparkChamber bgColor="#060606" />

      <main
        style={{
          background: 'transparent',
          color: '#E2E8F0',
          fontFamily: "'Inter', 'Outfit', sans-serif",
          position: 'relative',
          zIndex: 1,
          overflow: 'hidden',
          minHeight: '100vh',
          paddingTop: '88px',
          paddingBottom: '100px',
        }}
      >

        {/* ── Page header (Center-aligned, concise, bold matching font) ──── */}
        <div className="events-page-header" style={{ position: 'relative', zIndex: 2, maxWidth: '900px', margin: '0 auto', padding: '36px 24px 0px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h1 style={{
            fontSize: 'clamp(2.2rem, 6.5vw, 3.8rem)',
            fontFamily: '"Pacifico", "Yellowtail", "Damion", cursive',
            fontWeight: 400,
            lineHeight: 1.18,
            color: '#FFFFFF',
            margin: 0,
            letterSpacing: '0.01em',
            textShadow: '0 2px 16px rgba(0, 0, 0, 0.9), 0 0 32px rgba(0, 0, 0, 0.95)',
          }}>
            Events &amp; Workshops
          </h1>
          <p style={{ marginTop: '8px', fontSize: '0.875rem', color: '#CBD5E1', maxWidth: '480px', lineHeight: 1.6, textShadow: '0 2px 10px rgba(0, 0, 0, 0.9)', padding: '0 8px' }}>
            A complete timeline of AI CoLegion workshops, hackathons, and masterclasses.
          </p>
          {/* Subtle glowing connector to timeline spine */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '14px', gap: '3px' }}>
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#F59E0B', boxShadow: '0 0 10px rgba(245,158,11,0.85)' }} />
            <div style={{ width: '2px', height: '32px', background: 'linear-gradient(to bottom, rgba(245,158,11,0.8), rgba(245,158,11,0.30))' }} />
          </div>
        </div>

        {/* ── Timeline sections with continuous unified spine ─────────── */}
        <div className="events-timeline-container" style={{ position: 'relative', zIndex: 1, maxWidth: '1380px', margin: '0 auto' }}>
          {/* Continuous unbroken spine running full height of all events on desktop */}
          <div
            aria-hidden="true"
            className="events-desktop-spine"
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '2px',
              background: 'linear-gradient(to bottom, rgba(245,158,11,0.30) 0%, rgba(245,158,11,0.30) 96%, transparent 100%)',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          {EVENTS.map((evt, i) => (
            <EventSection
              key={evt.id}
              event={evt}
              isFirst={i === 0}
              isLast={i === EVENTS.length - 1}
            />
          ))}
        </div>

        {/* ── Footer spacer line ──────────────────────────────────────── */}
        <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 24px 60px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '14px 20px', borderRadius: '12px', background: 'rgba(245,158,11,0.04)', border: '1px solid rgba(245,158,11,0.15)', textAlign: 'center' }}>
            <MapPin size={14} color="#F59E0B" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.8125rem', color: '#94A3B8' }}>AI &amp; DS Department, VESIT · Chembur, Mumbai</span>
          </div>
        </div>
      </main>

      {/* Responsive & Animation Styles */}
      <style>{`
        @keyframes etd-pulse-anim {
          0%   { transform: scale(1);    opacity: 0.65; }
          70%  { transform: scale(2.2);  opacity: 0; }
          100% { transform: scale(2.2);  opacity: 0; }
        }
        .etd-pulse { animation: etd-pulse-anim 2.5s ease-out infinite; }

        /* Desktop layout (>= 901px) */
        @media (min-width: 901px) {
          .event-section-row {
            display: grid !important;
            grid-template-columns: minmax(0, 1fr) 48px minmax(0, 1fr) !important;
          }
          .event-spine-col {
            display: flex !important;
          }
          .event-mobile-header {
            display: none !important;
          }
          .event-mobile-divider {
            display: none !important;
          }
          .events-desktop-spine {
            display: block !important;
          }
        }

        /* Tablet & Mobile layout (<= 900px) */
        @media (max-width: 900px) {
          .event-section-row {
            display: flex !important;
            flex-direction: column !important;
            padding: 32px 20px 40px !important;
            gap: 20px !important;
            min-height: auto !important;
          }
          .event-section-first {
            padding-top: 16px !important;
          }
          .event-spine-col {
            display: none !important;
          }
          .events-desktop-spine {
            display: none !important;
          }
          .event-mobile-header {
            display: flex !important;
          }
          .event-mobile-divider {
            display: flex !important;
          }
          .event-left-card {
            padding-right: 0 !important;
            width: 100% !important;
            transform: none !important;
          }
          .event-gallery-col {
            padding-left: 0 !important;
            width: 100% !important;
            transform: none !important;
          }
          .event-carousel-card {
            min-height: auto !important;
            padding: 16px !important;
            border-radius: 18px !important;
          }
          .event-carousel-img-wrap {
            min-height: 260px !important;
            max-height: 380px !important;
          }
        }

        /* Small Mobile layout (<= 520px) */
        @media (max-width: 520px) {
          .event-section-row {
            padding: 24px 16px 36px !important;
            gap: 16px !important;
          }
          .events-page-header {
            padding: 20px 14px 0px !important;
          }
          .event-features-grid {
            grid-template-columns: 1fr !important;
            gap: 8px !important;
          }
          .event-stats-inner {
            display: grid !important;
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 6px !important;
          }
          .event-stat-item {
            padding-left: 0 !important;
            padding-right: 0 !important;
            border-right: none !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 6px !important;
          }
          .event-btn-group {
            flex-direction: column !important;
            width: 100% !important;
          }
          .event-btn-primary, .event-btn-secondary {
            width: 100% !important;
            justify-content: center !important;
          }
          .event-carousel-img-wrap {
            min-height: 220px !important;
            max-height: 320px !important;
          }
        }
      `}</style>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
