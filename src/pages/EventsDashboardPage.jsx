// src/pages/EventsDashboardPage.jsx
// Full-page scrollable Event Timeline Dashboard
// GSAP ScrollTrigger animations · Glassmorphism · Neon-cyan + Electric-purple

import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import {
  ArrowLeft, ArrowRight, Calendar, Clock, MapPin,
  Users, Database, FileText, Laptop, ExternalLink,
  ChevronLeft, ChevronRight, ImageIcon, Mic, Bot,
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
    id: 'vector-and-voices',
    status: 'upcoming',
    dateBadge: 'Coming Soon — 2025',
    monthLabel: 'UPCOMING · 2025',
    title: 'VECTOR & VOICES',
    subtitle: 'AGENTIC AI SUMMIT',
    category: 'Flagship Event',
    description: 'Our next flagship summit exploring voice interfaces, vector embeddings, and multi-modal agentic AI systems. Expect immersive sessions, live demos, keynote speakers, and competitive team challenges that push the frontier of AI.',
    features: [
      { icon: Mic,      label: 'Voice Interfaces',  color: '#00E5FF', bg: 'rgba(0,229,255,0.10)' },
      { icon: Database, label: 'Vector Systems',    color: '#A855F7', bg: 'rgba(168,85,247,0.10)' },
      { icon: Bot,      label: 'Agentic AI',        color: '#22D3EE', bg: 'rgba(34,211,238,0.10)' },
      { icon: Users,    label: 'Live Sessions',     color: '#818CF8', bg: 'rgba(129,140,248,0.10)' },
    ],
    stats: [
      { icon: Users,    value: 'TBA',    label: 'Participants' },
      { icon: Clock,    value: 'TBA',    label: 'Duration' },
      { icon: MapPin,   value: 'Online', label: 'Mode' },
    ],
    quote: 'Where vectors meet voices — the next frontier of AI interaction.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80', alt: 'Vector & Voices Poster', caption: 'Coming Soon' },
      { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80', alt: 'Preview', caption: 'Event Preview' },
    ],
  },
  {
    id: 'mind-mesh',
    status: 'past',
    dateBadge: '20th & 21st August 2025',
    monthLabel: 'AUGUST · 2025',
    title: 'MIND MESH',
    subtitle: 'AI MEMORY ENGINE WORKSHOP',
    category: 'The RAG Workshop',
    description: 'A hands-on workshop on Agentic RAG where participants explored RAG concepts, embeddings, vector databases, and built real-world projects with PDF loaders, retrievers, live chat systems, and collaborative AI agents for complex tasks.',
    features: [
      { icon: Laptop,   label: 'Hands-on Learning',      color: '#00E5FF', bg: 'rgba(0,229,255,0.10)' },
      { icon: Users,    label: 'AI Agents & RAG',         color: '#A855F7', bg: 'rgba(168,85,247,0.10)' },
      { icon: Database, label: 'Real-world Projects',     color: '#22D3EE', bg: 'rgba(34,211,238,0.10)' },
      { icon: FileText, label: 'PDF Loaders & Retrieval', color: '#818CF8', bg: 'rgba(129,140,248,0.10)' },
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
      { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&auto=format&fit=crop&q=80', alt: 'Projects', caption: 'Hands-on Projects' },
      { url: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1200&auto=format&fit=crop&q=80', alt: 'Collaboration', caption: 'Team Collaboration' },
    ],
  },
  {
    id: 'nvidia-fundamentals',
    status: 'past',
    dateBadge: 'Mid 2025',
    monthLabel: 'MID · 2025',
    title: 'NVIDIA DL FUNDAMENTALS',
    subtitle: 'DEEP LEARNING CERTIFICATION WORKSHOP',
    category: 'NVIDIA Workshop',
    description: 'Held with the AI & DS Department, this NVIDIA-certified workshop for TE AI & DS students covered deep learning concepts, CNNs, PyTorch, transfer learning, and NLP. Students built a hands-on fruit classification project and earned recognized certification.',
    features: [
      { icon: Brain,    label: 'Deep Learning',     color: '#00E5FF', bg: 'rgba(0,229,255,0.10)' },
      { icon: Network,  label: 'CNNs & PyTorch',    color: '#A855F7', bg: 'rgba(168,85,247,0.10)' },
      { icon: Zap,      label: 'Transfer Learning', color: '#22D3EE', bg: 'rgba(34,211,238,0.10)' },
      { icon: BookOpen, label: 'NLP Foundations',   color: '#818CF8', bg: 'rgba(129,140,248,0.10)' },
    ],
    stats: [
      { icon: Users,  value: '60+',    label: 'Students' },
      { icon: Clock,  value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Lab',    label: 'Mode' },
    ],
    quote: 'From pixels to predictions — mastering the art of deep learning with NVIDIA.',
    attribution: "AI Colegion × NVIDIA '25",
    images: [
      { url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&auto=format&fit=crop&q=80', alt: 'NVIDIA Workshop Poster', caption: 'Workshop Poster' },
      { url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80', alt: 'Lab Session', caption: 'Lab Session' },
      { url: 'https://images.unsplash.com/photo-1516110833967-0b5716ca1387?w=1200&auto=format&fit=crop&q=80', alt: 'Certification', caption: 'Certification Day' },
    ],
  },
  {
    id: 'hack-ai-thon-3',
    status: 'past',
    dateBadge: 'March 2025',
    monthLabel: 'MARCH · 2025',
    title: 'HACK-AI-THON 3',
    subtitle: 'AI / ML HACKATHON 3.0',
    category: 'Hackathon 3.0',
    description: 'An AI/ML hackathon with two advanced tracks: The AI Entity Awakens — real-time voice, text, and avatar interaction — and The AI Sentinel of Knowledge — ERP-integrated intelligent knowledge bots. Teams competed across abstract, prototype, and jury presentation rounds.',
    features: [
      { icon: Trophy,   label: 'Competitive Track',    color: '#00E5FF', bg: 'rgba(0,229,255,0.10)' },
      { icon: Bot,      label: 'Avatar AI Systems',    color: '#A855F7', bg: 'rgba(168,85,247,0.10)' },
      { icon: Network,  label: 'ERP Bot Integration',  color: '#22D3EE', bg: 'rgba(34,211,238,0.10)' },
      { icon: Code,     label: 'Prototype to Deploy',  color: '#818CF8', bg: 'rgba(129,140,248,0.10)' },
    ],
    stats: [
      { icon: Users,  value: '80+',    label: 'Teams' },
      { icon: Clock,  value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Offline', label: 'Mode' },
    ],
    quote: 'Build it, break it, iterate — the spirit of Hack-AI-Thon lives in every commit.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&auto=format&fit=crop&q=80', alt: 'Hackathon Poster', caption: 'Event Poster' },
      { url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=1200&auto=format&fit=crop&q=80', alt: 'Teams at Work', caption: 'Teams at Work' },
      { url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80', alt: 'Presentations', caption: 'Final Presentations' },
    ],
  },
  {
    id: 'skill-development-program',
    status: 'past',
    dateBadge: 'February 2025',
    monthLabel: 'FEBRUARY · 2025',
    title: 'SKILL DEV PROGRAM',
    subtitle: 'FLUTTER & SUPABASE MOBILE BOOTCAMP',
    category: 'Flutter & Supabase',
    description: 'A two-day mobile app development workshop covering Flutter UI/UX design and Supabase backend integration. Students built a fully functional expense tracker from scratch, learning the complete process from design to deployment of scalable mobile apps.',
    features: [
      { icon: Monitor,  label: 'Flutter UI/UX',     color: '#00E5FF', bg: 'rgba(0,229,255,0.10)' },
      { icon: Database, label: 'Supabase Backend',  color: '#A855F7', bg: 'rgba(168,85,247,0.10)' },
      { icon: Zap,      label: 'Mobile App Build',  color: '#22D3EE', bg: 'rgba(34,211,238,0.10)' },
      { icon: Code,     label: 'Full-Stack Deploy', color: '#818CF8', bg: 'rgba(129,140,248,0.10)' },
    ],
    stats: [
      { icon: Users,  value: '70+',    label: 'Participants' },
      { icon: Clock,  value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Hybrid', label: 'Mode' },
    ],
    quote: 'From idea to app in two days — the power of modern mobile development stacks.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80', alt: 'Skill Dev Poster', caption: 'Event Poster' },
      { url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80', alt: 'Workshop', caption: 'Workshop Session' },
      { url: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&auto=format&fit=crop&q=80', alt: 'App Demo', caption: 'App Demos' },
    ],
  },
  {
    id: 'winter-school',
    status: 'past',
    dateBadge: 'January 2025',
    monthLabel: 'JANUARY · 2025',
    title: 'WINTER SCHOOL',
    subtitle: 'ML FOUNDATIONS BOOTCAMP',
    category: 'ML Foundation',
    description: "A two-day Machine Learning workshop covering Regression, Classification, and Clustering through hands-on projects: laptop price prediction and a Spotify song recommender. Beginner-friendly, certified sessions that built confidence in building and deploying ML models.",
    features: [
      { icon: Brain,  label: 'ML Fundamentals',   color: '#00E5FF', bg: 'rgba(0,229,255,0.10)' },
      { icon: Target, label: 'Regression & Class.', color: '#A855F7', bg: 'rgba(168,85,247,0.10)' },
      { icon: Zap,    label: 'Clustering Methods', color: '#22D3EE', bg: 'rgba(34,211,238,0.10)' },
      { icon: Star,   label: 'Certified Completion', color: '#818CF8', bg: 'rgba(129,140,248,0.10)' },
    ],
    stats: [
      { icon: Users,  value: '100+',   label: 'Participants' },
      { icon: Clock,  value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Online', label: 'Mode' },
    ],
    quote: 'Machine learning begins with asking the right questions — Winter School taught us how.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80', alt: 'Winter School Poster', caption: 'Event Poster' },
      { url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&auto=format&fit=crop&q=80', alt: 'Workshop', caption: 'Workshop Session' },
    ],
  },
  {
    id: 'clash-of-coders',
    status: 'past',
    dateBadge: 'January 2025',
    monthLabel: 'JANUARY · 2025',
    title: 'CLASH OF CODERS',
    subtitle: 'DSA CODING CONTEST ON HACKERRANK',
    category: 'DSA Coding Contest',
    description: 'A competitive DSA coding contest on HackerRank for AI & DS students, strengthening problem-solving, DSA fundamentals, and interview preparation. Easy-to-medium challenges in a competitive arena, with Certificates of Achievement for top performers.',
    features: [
      { icon: Code,    label: 'DSA Challenges',    color: '#00E5FF', bg: 'rgba(0,229,255,0.10)' },
      { icon: Trophy,  label: 'Competitive Arena', color: '#A855F7', bg: 'rgba(168,85,247,0.10)' },
      { icon: Zap,     label: 'HackerRank',        color: '#22D3EE', bg: 'rgba(34,211,238,0.10)' },
      { icon: Star,    label: 'Certifications',    color: '#818CF8', bg: 'rgba(129,140,248,0.10)' },
    ],
    stats: [
      { icon: Users,  value: '120+',    label: 'Participants' },
      { icon: Clock,  value: '3 Hours', label: 'Duration' },
      { icon: MapPin, value: 'Online',  label: 'Mode' },
    ],
    quote: 'Code sharp, think sharper — every problem solved is a skill unlocked.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80', alt: 'Clash of Coders Poster', caption: 'Event Poster' },
      { url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&auto=format&fit=crop&q=80', alt: 'Participants', caption: 'Participants' },
    ],
  },
  {
    id: 'virtual-minds',
    status: 'past',
    dateBadge: 'October 2024',
    monthLabel: 'OCTOBER · 2024',
    title: 'VIRTUAL MINDS',
    subtitle: 'AI AGENT DEVELOPMENT WORKSHOP',
    category: 'AI Agent Workshop',
    description: "Participants explored AI agent fundamentals, Crew AI, and how agents differ from conversational AI. Through hands-on projects with multiple LLMs and tools, attendees gained practical experience building real-world AI agent pipelines and applications.",
    features: [
      { icon: Bot,     label: 'AI Agent Design',  color: '#00E5FF', bg: 'rgba(0,229,255,0.10)' },
      { icon: Network, label: 'Crew AI Systems',  color: '#A855F7', bg: 'rgba(168,85,247,0.10)' },
      { icon: Brain,   label: 'Multi-LLM Build',  color: '#22D3EE', bg: 'rgba(34,211,238,0.10)' },
      { icon: Zap,     label: 'Real-world Deploy', color: '#818CF8', bg: 'rgba(129,140,248,0.10)' },
    ],
    stats: [
      { icon: Users,  value: '80+',   label: 'Participants' },
      { icon: Clock,  value: '1 Day', label: 'Duration' },
      { icon: MapPin, value: 'Online', label: 'Mode' },
    ],
    quote: 'Virtual minds, real impact — AI agents are not the future, they are the now.',
    attribution: "AI Colegion Events '24",
    images: [
      { url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&auto=format&fit=crop&q=80', alt: 'Virtual Minds Poster', caption: 'Event Poster' },
      { url: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1200&auto=format&fit=crop&q=80', alt: 'Workshop', caption: 'Workshop Session' },
      { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&auto=format&fit=crop&q=80', alt: 'Projects', caption: 'Agent Projects' },
    ],
  },
  {
    id: 'success-diaries',
    status: 'past',
    dateBadge: 'September 2024',
    monthLabel: 'SEPTEMBER · 2024',
    title: 'SUCCESS DIARIES',
    subtitle: 'CAREER GUIDANCE & ROADMAP SESSION',
    category: 'Career Guidance',
    description: 'An interactive guidance session with final-year speakers sharing career paths: GSoC, GATE, and placements. Participants gained resume strategies, portfolio building tips, and interview preparation through a highly engaging Q&A with senior students and alumni.',
    features: [
      { icon: Target,   label: 'Career Roadmaps',  color: '#00E5FF', bg: 'rgba(0,229,255,0.10)' },
      { icon: BookOpen, label: 'GSoC & GATE Paths', color: '#A855F7', bg: 'rgba(168,85,247,0.10)' },
      { icon: Star,     label: 'Portfolio Building', color: '#22D3EE', bg: 'rgba(34,211,238,0.10)' },
      { icon: Users,    label: 'Peer Networking',   color: '#818CF8', bg: 'rgba(129,140,248,0.10)' },
    ],
    stats: [
      { icon: Users,  value: '150+',    label: 'Participants' },
      { icon: Clock,  value: '3 Hours', label: 'Duration' },
      { icon: MapPin, value: 'Offline', label: 'Mode' },
    ],
    quote: 'Success leaves clues — every story shared here is a map for those who follow.',
    attribution: "AI Colegion Events '24",
    images: [
      { url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80', alt: 'Success Diaries Poster', caption: 'Event Poster' },
      { url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&auto=format&fit=crop&q=80', alt: 'Speaker Session', caption: 'Speaker Session' },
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
    <Glass style={{ padding: '16px', borderRadius: '18px', border: '1px solid rgba(255,255,255,0.09)' }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <ImageIcon size={13} color="#00E5FF" />
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#CBD5E1', letterSpacing: '0.04em' }}>Event Highlight</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 600 }}>{idx + 1} / {total}</span>
          <div style={{ display: 'flex', gap: '5px' }}>
            <button
              onClick={() => go(idx - 1)} aria-label="Previous"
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
      <div
        ref={imgWrapRef}
        style={{ borderRadius: '12px', overflow: 'hidden', position: 'relative', aspectRatio: '16/9', background: '#0F1520', transition: 'opacity 0.2s ease' }}
      >
        <SafeImg src={cur.url} fallback={cur.fallback} alt={cur.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(11,15,26,0.85), transparent)', padding: '18px 14px 10px' }}>
          <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'rgba(226,232,240,0.72)', letterSpacing: '0.04em' }}>{cur.caption}</span>
        </div>
      </div>
      {/* Dots */}
      <div style={{ display: 'flex', gap: '5px', justifyContent: 'center', marginTop: '12px' }}>
        {images.map((_, i) => (
          <button
            key={i} onClick={() => go(i)} aria-label={`Image ${i + 1}`}
            style={{ width: i === idx ? '20px' : '6px', height: '6px', borderRadius: '999px', background: i === idx ? '#00E5FF' : 'rgba(255,255,255,0.18)', border: 'none', cursor: 'pointer', padding: 0, transition: 'width 0.3s ease, background 0.3s ease', boxShadow: i === idx ? '0 0 7px rgba(0,229,255,0.55)' : 'none' }}
          />
        ))}
      </div>
    </Glass>
  );
};

// ─── Single Event Section ──────────────────────────────────────────────────────
const EventSection = ({ event, isFirst, isLast }) => {
  const sectionRef = useRef(null);
  const leftRef    = useRef(null);
  const rightRef   = useRef(null);
  const nodeRef    = useRef(null);
  const monthRef   = useRef(null);
  const pillRef    = useRef(null);
  const chipsRef   = useRef([]);
  const statsRef   = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = { trigger: sectionRef.current, start: 'top 78%', toggleActions: 'play none none reverse' };
      const easeCustom = 'power2.out';

      // Month label
      gsap.fromTo(monthRef.current, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.4, ease: easeCustom, scrollTrigger: { ...trigger, start: 'top 82%' } });
      // Node
      gsap.fromTo(nodeRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)', scrollTrigger: { ...trigger, start: 'top 80%' } });
      // Category pill
      gsap.fromTo(pillRef.current, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.4, ease: easeCustom, scrollTrigger: { ...trigger, start: 'top 78%' } });
      // Left card
      gsap.fromTo(leftRef.current, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, ease: easeCustom, scrollTrigger: trigger });
      // Right card
      gsap.fromTo(rightRef.current, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, ease: easeCustom, scrollTrigger: trigger });
      // Feature chips stagger
      const chips = chipsRef.current.filter(Boolean);
      if (chips.length) {
        gsap.fromTo(chips, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: easeCustom, scrollTrigger: { ...trigger, start: 'top 72%' } });
      }
      // Stats bar
      gsap.fromTo(statsRef.current, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: easeCustom, scrollTrigger: { ...trigger, start: 'top 70%' } });

      // Node pulse on center-viewport
      ScrollTrigger.create({
        trigger: nodeRef.current,
        start: 'top 55%',
        onEnter: () => gsap.fromTo(nodeRef.current, { scale: 1 }, { scale: 1.35, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.inOut' }),
      });

      // Fade out when scrolling past
      gsap.to([leftRef.current, rightRef.current], {
        opacity: 0.22, scale: 0.98,
        scrollTrigger: { trigger: sectionRef.current, start: 'bottom 42%', end: 'bottom -10%', scrub: 1 },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const isUpcoming = event.status === 'upcoming';

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 88px 1fr',
        alignItems: 'stretch',
        maxWidth: '1380px',
        margin: '0 auto',
        padding: '72px 40px',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      {/* ── LEFT: Event Detail Card ──────────────────────────────────── */}
      <div
        ref={leftRef}
        style={{ paddingRight: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '18px' }}
      >
        {/* Date badge + category pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 13px', borderRadius: '7px', border: '1.5px solid rgba(0,229,255,0.4)', background: 'rgba(0,229,255,0.06)', fontSize: '0.75rem', fontWeight: 600, color: '#00E5FF' }}>
            <Calendar size={12} color="#00E5FF" />
            {event.dateBadge}
          </div>
          {isUpcoming && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 13px', borderRadius: '999px', background: 'rgba(249,115,22,0.10)', border: '1px solid rgba(249,115,22,0.30)', fontSize: '0.7rem', fontWeight: 700, color: '#FB923C' }}>
              <Sparkles size={11} />
              Coming Soon
            </div>
          )}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 13px', borderRadius: '999px', background: 'rgba(168,85,247,0.10)', border: '1px solid rgba(168,85,247,0.26)', fontSize: '0.75rem', fontWeight: 600, color: '#C084FC' }}>
            <span style={{ fontSize: '0.65rem' }}>◈</span>
            {event.category}
          </div>
        </div>

        {/* Title */}
        <div>
          <h2 style={{ fontSize: 'clamp(2.4rem, 4vw, 4.2rem)', fontWeight: 900, letterSpacing: '-0.025em', lineHeight: 1.0, margin: 0, background: 'linear-gradient(135deg, #FFFFFF 35%, #00E5FF 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {event.title}
          </h2>
          <p style={{ marginTop: '8px', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.22em', color: 'rgba(148,163,184,0.62)', textTransform: 'uppercase' }}>
            {event.subtitle}
          </p>
        </div>

        {/* Description */}
        <p style={{ fontSize: '0.875rem', color: '#94A3B8', lineHeight: 1.72, maxWidth: '480px', margin: 0 }}>
          {event.description}
        </p>

        {/* Feature chips */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '9px' }}>
          {event.features.map(({ icon: Icon, label, color, bg }, fi) => (
            <Glass
              key={label}
              ref={el => chipsRef.current[fi] = el}
              style={{ padding: '11px 14px', display: 'flex', alignItems: 'center', gap: '10px', borderRadius: '11px', cursor: 'default', transition: 'background 0.2s, border-color 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = `${color}44`; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
            >
              <div style={{ width: '30px', height: '30px', borderRadius: '7px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: bg }}>
                <Icon size={15} color={color} />
              </div>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#CBD5E1', lineHeight: 1.3 }}>{label}</span>
            </Glass>
          ))}
        </div>

        {/* Stats bar */}
        <Glass ref={statsRef} style={{ padding: '14px 20px', borderRadius: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {event.stats.map(({ icon: Icon, value, label }, si) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '9px', flex: 1, borderRight: si < event.stats.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none', paddingRight: si < event.stats.length - 1 ? '14px' : 0, paddingLeft: si > 0 ? '14px' : 0 }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'rgba(0,229,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={13} color="#00E5FF" />
                </div>
                <div>
                  <p style={{ fontSize: '1rem', fontWeight: 800, color: '#F1F5F9', margin: 0, lineHeight: 1 }}>{value}</p>
                  <p style={{ fontSize: '0.6rem', color: '#64748B', margin: 0, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>{label}</p>
                </div>
              </div>
            ))}
          </div>
        </Glass>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <a
            href="#"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '11px 22px', borderRadius: '999px', background: 'linear-gradient(135deg, #00E5FF, #0EA5E9)', color: '#0B0F1A', fontWeight: 700, fontSize: '0.8125rem', textDecoration: 'none', letterSpacing: '0.02em', boxShadow: '0 0 20px rgba(0,229,255,0.32)', transition: 'box-shadow 0.25s, transform 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 36px rgba(0,229,255,0.55)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 20px rgba(0,229,255,0.32)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            View Gallery <ArrowRight size={14} />
          </a>
          <button
            style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '11px 22px', borderRadius: '11px', background: 'rgba(255,255,255,0.04)', border: '1.5px solid rgba(255,255,255,0.12)', color: '#CBD5E1', fontWeight: 600, fontSize: '0.8125rem', cursor: 'pointer', transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            <FileText size={13} /> Event Resources
          </button>
        </div>
      </div>

      {/* ── CENTER: Timeline Spine ────────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        {/* Full-height spine behind everything */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: 0, bottom: 0, width: '2px',
          background: isFirst
            ? 'linear-gradient(to bottom, transparent 0%, rgba(0,229,255,0.30) 12%, rgba(0,229,255,0.30) 100%)'
            : isLast
            ? 'linear-gradient(to bottom, rgba(0,229,255,0.30) 0%, rgba(0,229,255,0.30) 88%, transparent 100%)'
            : 'rgba(0,229,255,0.28)',
          zIndex: 0,
        }} />
        {/* Content centered on spine */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', position: 'relative', zIndex: 1 }}>
          {/* Month label */}
          <span
            ref={monthRef}
            style={{ fontSize: '0.52rem', fontWeight: 800, color: 'rgba(0,229,255,0.72)', letterSpacing: '0.14em', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.4, maxWidth: '72px', wordBreak: 'break-word' }}
          >
            {event.monthLabel}
          </span>
          {/* Short connector */}
          <div style={{ width: '2px', height: '18px', background: 'rgba(0,229,255,0.4)' }} />
          {/* Glowing node */}
          <div
            ref={nodeRef}
            style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#00E5FF', boxShadow: '0 0 0 3px rgba(0,229,255,0.15), 0 0 18px rgba(0,229,255,0.70)', flexShrink: 0, position: 'relative' }}
          >
            <div className="etd-pulse" style={{ position: 'absolute', inset: '-5px', borderRadius: '50%', border: '1.5px solid rgba(0,229,255,0.35)' }} />
          </div>
          {/* Short connector */}
          <div style={{ width: '2px', height: '8px', background: 'rgba(0,229,255,0.4)' }} />
          {/* Category pill */}
          <Glass
            ref={pillRef}
            style={{ padding: '7px 9px', borderRadius: '9px', textAlign: 'center', border: '1px solid rgba(0,229,255,0.18)', maxWidth: '72px' }}
          >
            <p style={{ fontSize: '0.5rem', fontWeight: 700, color: '#00E5FF', margin: 0, lineHeight: 1.4, wordBreak: 'break-word' }}>◈ {event.category}</p>
            <p style={{ fontSize: '0.46rem', color: 'rgba(148,163,184,0.62)', margin: '3px 0 0', lineHeight: 1.3 }}>
              {isUpcoming ? 'Upcoming event' : 'Completed chapter'}
            </p>
          </Glass>
        </div>
      </div>

      {/* ── RIGHT: Carousel + Quote ───────────────────────────────────── */}
      <div
        ref={rightRef}
        style={{ paddingLeft: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}
      >
        <EventCarousel images={event.images} />
        {/* Quote card */}
        <Glass style={{ padding: '22px 24px 18px', borderRadius: '14px', border: '1px solid rgba(168,85,247,0.16)', background: 'rgba(168,85,247,0.04)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ fontSize: '5.5rem', lineHeight: 0.65, color: 'rgba(168,85,247,0.38)', fontFamily: 'Georgia, serif', position: 'absolute', top: '6px', left: '12px', userSelect: 'none', pointerEvents: 'none' }}>"</div>
          <p style={{ fontSize: '0.875rem', fontStyle: 'italic', color: '#CBD5E1', lineHeight: 1.68, margin: '22px 0 14px', position: 'relative', zIndex: 1 }}>
            {event.quote}
          </p>
          <p style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(148,163,184,0.56)', textAlign: 'right', letterSpacing: '0.06em', margin: 0, position: 'relative', zIndex: 1 }}>
            — {event.attribution}
          </p>
        </Glass>
      </div>
    </section>
  );
};

// ─── Main Dashboard Page ──────────────────────────────────────────────────────
export default function EventsDashboardPage() {
  return (
    <>
      <Navbar />
      <main
        style={{
          background: '#0B0F1A',
          color: '#E2E8F0',
          fontFamily: "'Inter', 'Outfit', sans-serif",
          position: 'relative',
          overflow: 'hidden',
          minHeight: '100vh',
        }}
      >
        {/* Fixed background gradient blobs */}
        <div aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-120px', right: '-160px', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,255,0.09) 0%, transparent 70%)', filter: 'blur(60px)' }} />
          <div style={{ position: 'absolute', bottom: '-140px', left: '-180px', width: '640px', height: '640px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)', filter: 'blur(70px)' }} />
        </div>

        {/* ── Page header ────────────────────────────────────────────── */}
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '1380px', margin: '0 auto', padding: '32px 40px 0' }}>
          <Link
            to="/"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: 'rgba(148,163,184,0.5)', fontSize: '0.8125rem', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#00E5FF'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(148,163,184,0.5)'}
          >
            <ArrowLeft size={13} />
            All Events
          </Link>
          <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 900, letterSpacing: '-0.02em', color: '#F1F5F9', margin: 0 }}>
              Events &amp; Workshops
            </h1>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 13px', borderRadius: '999px', background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.22)', fontSize: '0.7rem', fontWeight: 700, color: '#00E5FF', letterSpacing: '0.06em' }}>
              <Sparkles size={11} />
              {EVENTS.length} Events
            </div>
          </div>
          <p style={{ marginTop: '6px', fontSize: '0.875rem', color: '#64748B', maxWidth: '480px' }}>
            A complete timeline of AI CoLegion workshops, hackathons, and masterclasses.
          </p>
        </div>

        {/* ── Timeline sections ───────────────────────────────────────── */}
        <div style={{ position: 'relative', zIndex: 1 }}>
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
        <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 40px 60px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '16px 24px', borderRadius: '12px', background: 'rgba(0,229,255,0.04)', border: '1px solid rgba(0,229,255,0.12)' }}>
            <MapPin size={14} color="#00E5FF" />
            <span style={{ fontSize: '0.8125rem', color: '#64748B' }}>AI &amp; DS Department, VESIT · Chembur, Mumbai</span>
          </div>
        </div>
      </main>

      {/* Animation styles */}
      <style>{`
        @keyframes etd-pulse-anim {
          0%   { transform: scale(1);    opacity: 0.65; }
          70%  { transform: scale(2.2);  opacity: 0; }
          100% { transform: scale(2.2);  opacity: 0; }
        }
        .etd-pulse { animation: etd-pulse-anim 2.5s ease-out infinite; }

        @media (max-width: 860px) {
          section[data-etd="true"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <Footer />
      <ScrollToTop />
    </>
  );
}
