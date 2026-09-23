// src/pages/EventsDashboardPage.jsx
// Premium Editorial Event Carousel & Showcase
// Inspired by high-end technology & design publications
// Preserves brand identity, existing event data, navigation, and typography

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import ParticleWaveCanvas from '../landing/ParticleWaveCanvas';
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

// ─── All Events Data (enriched & preserved) ───────────────────────────────────
const EVENTS = [
  {
    id: 'pacverse',
    status: 'past',
    dateBadge: '13th & 14th August 2026',
    monthLabel: 'AUGUST · 2026',
    title: 'PACVERSE',
    subtitle: 'REINFORCEMENT LEARNING WORKSHOP',
    category: 'RL Workshop',
    shortDesc: 'Pac-Man AI agents, Q-learning, State-Action-Reward cycles, and ε-Greedy.',
    description: 'A two-day hands-on workshop exploring Machine Learning and Reinforcement Learning through Pac-Man. Students mastered core RL fundamentals—State, Action, Reward, and Policy Updates—and implemented Q-Learning algorithms with ε-Greedy exploration to build intelligent, self-learning AI agents.',
    features: [
      { icon: Bot, label: 'Pac-Man AI Agents', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Brain, label: 'Q-Learning & Q-Tables', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Target, label: 'ε-Greedy & Policy Updates', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Laptop, label: 'Hands-on RL Lab Sessions', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '75+', label: 'Participants' },
      { icon: Clock, value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Offline', label: 'Mode' },
    ],
    quote: 'State → Action → Reward — building AI that improves with every single decision.',
    attribution: "AI Colegion Events '26",
    images: [
      { url: '/events/pacverse-poster.png', alt: 'PACVERSE Reinforcement Learning Workshop Poster', caption: 'Official Poster' },
      { url: '/events/pacverse-session.jpg', alt: 'PACVERSE Hands-on Lab Session', caption: 'Workshop Lab Session' },
    ],
  },
  {
    id: 'llm-council',
    status: 'past',
    dateBadge: '25th & 26th February 2026',
    monthLabel: 'FEBRUARY · 2026',
    title: 'LLM Council',
    subtitle: 'MULTI-AGENT LLM ARCHITECTURE WORKSHOP',
    category: 'LLM Workshop',
    shortDesc: 'Multi-LLM synthesis, prompting, fine-tuning, and Chairman model consensus.',
    description: 'AI CoLegion organized a two-day workshop, LLM Council, on February 25–26, 2026, featuring Nidhi Salian, Soumya Naik, Shreya Dandekar, and Fahad Bhati (SE-AIDS) as speakers. The workshop introduced students to the evolution of AI, ML, Deep Learning, and Large Language Models, along with concepts such as Top-K, Top-P, hallucinations, tokenization, embeddings, prompting, fine-tuning, and temperature. Participants also explored the LLM Council architecture, where multiple LLMs independently generate and anonymously review responses before a final “Chairman” model synthesizes the best answer. With 82 registrations, including students and faculty, the session successfully combined conceptual learning with practical insights, encouraging participants to explore the growing applications of LLMs in real-world scenarios.',
    features: [
      { icon: Brain, label: 'LLM Council Architecture', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Bot, label: 'Multi-LLM Consensus', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Network, label: 'Prompting & Fine-Tuning', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Laptop, label: 'Hands-on Labs (210 & 211)', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '82', label: 'Registrations' },
      { icon: Clock, value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Lab 210 & 211', label: 'Venue' },
    ],
    quote: 'When LLMs think together — multiple minds, one unified verdict.',
    attribution: "AI Colegion Events '26",
    images: [
      { url: '/events/llm-council-poster.png', alt: 'LLM Council Workshop Official Poster', caption: 'Official Poster' },
    ],
  },
  {
    id: 'hack-ai-thon-4',
    status: 'past',
    previousVersionId: 'hack-ai-thon-3',
    dateBadge: '31st Jan – 2nd Feb 2026',
    monthLabel: 'FEBRUARY · 2026',
    title: 'Hack-AI-Thon 4.0',
    subtitle: '24-HOUR ONLINE AI HACKATHON',
    category: 'Hackathon 4.0',
    shortDesc: '24-hour AI solution sprint, mentorship, and offline jury presentations.',
    description: 'This 24-hour online hackathon encouraged real-world AI solution development. Dr. Anjali Yeole delivered the opening address. After problem statements were released, teams worked intensively with mentoring support. Shortlisted teams presented offline on February 2, 2026. Results:\nPS1: Winner - Team ByteBlazers; Runner-up - Team Data Dynamo\nPS2: Winner - Team Ruby; Runner-up - Team Genesis.',
    features: [
      { icon: Trophy, label: '₹20,000 Prize Pool', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Bot, label: '2 Problem Statements', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Network, label: 'Expert Mentorship', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Code, label: 'Offline Jury Defense', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '₹20,000', label: 'Prize Pool' },
      { icon: Clock, value: '24 Hours', label: 'Duration' },
      { icon: MapPin, value: 'Hybrid', label: 'Mode' },
    ],
    quote: 'From midnight ideation to final jury defense — defining the future with code.',
    attribution: "AI Colegion Events '26",
    images: [
      { url: '/events/hack-ai-thon-4-poster.png', alt: 'HACK-AI-THON 4.0 Official Poster', caption: 'Official Poster' },
      { url: '/events/hack-ai-thon-4-presentation.jpg', alt: 'HACK-AI-THON 4.0 Offline Presentation', caption: 'Jury Evaluation' },
    ],
  },
  {
    id: 'success-diaries-2025',
    status: 'past',
    previousVersionId: 'success-diaries',
    dateBadge: '25th September 2025',
    monthLabel: 'SEPTEMBER · 2025',
    title: 'Success Diaries 2025',
    subtitle: 'SENIOR PANEL & CAREER ROADMAPS',
    category: 'Career Guidance',
    shortDesc: 'Panel discussion on CP, hackathons, open-source, placements, and startups.',
    description: 'Held on September 25, 2025, the event featured an interactive panel with final-year students Ayush Bangar, Chinmay Chaudhari, Anushka Shahane, and Mayur Jadhav. They shared insights on competitive programming, hackathons, open source, placements, and entrepreneurship, offering practical guidance on career growth, academics, and opportunities.',
    features: [
      { icon: Users, label: 'Senior Panel Discussion', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Trophy, label: 'Hackathons & CP', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Code, label: 'Open Source & Dev', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Target, label: 'Placements & Startups', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '180+', label: 'Students' },
      { icon: Clock, value: '12:30 PM', label: 'Time' },
      { icon: MapPin, value: 'Auditorium', label: 'Venue' },
    ],
    quote: 'Real stories, real roadmaps — learning directly from those who walked the path before us.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: '/events/success-diaries-2025-poster.jpg', alt: 'Success Diaries 2025 Poster', caption: 'Official Poster' },
      { url: '/events/success-diaries-2025-session.png', alt: 'Success Diaries 2025 Speaker Presentation', caption: 'Senior Panel Session' },
    ],
  },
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
      { icon: Laptop, label: 'Hands-on Learning', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Users, label: 'AI Agents & RAG', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Database, label: 'Real-world Projects', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: FileText, label: 'PDF Loaders & Retrieval', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '215+', label: 'Participants' },
      { icon: Clock, value: '2 Days', label: 'Duration' },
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
      { icon: Brain, label: 'Deep Learning', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Network, label: 'CNNs & PyTorch', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Zap, label: 'Transfer Learning', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: BookOpen, label: 'NLP Foundations', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '60+', label: 'Students' },
      { icon: Clock, value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Lab', label: 'Mode' },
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
      { icon: Trophy, label: 'Competitive Track', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Bot, label: 'Avatar AI Systems', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Network, label: 'ERP Bot Integration', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Code, label: 'Prototype to Deploy', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '80+', label: 'Teams' },
      { icon: Clock, value: '2 Days', label: 'Duration' },
      { icon: MapPin, value: 'Offline', label: 'Mode' },
    ],
    quote: 'Build it, break it, iterate — the spirit of Hack-AI-Thon lives in every commit.',
    attribution: "AI Colegion Events '25",
    images: [
      { url: '/events/hack-ai-thon-3-presentation.png', alt: 'HACK-AI-THON 3.0 Official Poster', caption: 'Official Poster' },
      { url: '/events/hack-ai-thon-3-poster.jpg', alt: 'HACK-AI-THON 3.0 Jury Presentation', caption: 'Jury Presentation' },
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
      { icon: Monitor, label: 'Flutter UI/UX', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Database, label: 'Supabase Backend', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Zap, label: 'Mobile App Build', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Code, label: 'Full-Stack Deploy', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '70+', label: 'Participants' },
      { icon: Clock, value: '2 Days', label: 'Duration' },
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
      { icon: Brain, label: 'ML Fundamentals', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Target, label: 'Regression & Class.', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Zap, label: 'Clustering Methods', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Star, label: 'Certified Completion', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '100+', label: 'Participants' },
      { icon: Clock, value: '2 Days', label: 'Duration' },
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
      { icon: Code, label: 'DSA Challenges', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Trophy, label: 'Competitive Arena', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Zap, label: 'HackerRank', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Star, label: 'Certifications', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '120+', label: 'Participants' },
      { icon: Clock, value: '3 Hours', label: 'Duration' },
      { icon: MapPin, value: 'Online', label: 'Mode' },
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
      { icon: Bot, label: 'AI Agent Design', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: Network, label: 'Crew AI Systems', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Brain, label: 'Multi-LLM Build', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Zap, label: 'Real-world Deploy', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '80+', label: 'Participants' },
      { icon: Clock, value: '1 Day', label: 'Duration' },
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
      { icon: Target, label: 'Career Roadmaps', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { icon: BookOpen, label: 'GSoC & GATE Paths', color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
      { icon: Star, label: 'Portfolio Building', color: '#D97706', bg: 'rgba(217,119,6,0.12)' },
      { icon: Users, label: 'Peer Networking', color: '#EAB308', bg: 'rgba(234,179,8,0.12)' },
    ],
    stats: [
      { icon: Users, value: '150+', label: 'Participants' },
      { icon: Clock, value: '3 Hours', label: 'Duration' },
      { icon: MapPin, value: 'Offline', label: 'Mode' },
    ],
    quote: 'Success leaves clues — every story shared here is a map for those who follow.',
    attribution: "AI Colegion Events '24",
    images: [
      { url: '/events/success-diaries-auditorium.png', alt: 'Success Diaries Career Guidance Poster', caption: 'Official Poster' },
      { url: '/events/success-diaries-poster.jpg', alt: 'Success Diaries Auditorium Speaker Session', caption: 'Auditorium Session' },
    ],
  },
];

// ─── Reusable Event Card ───────────────────────────────────────────────────────
const EventCard = ({ evt, onSelect, isFlagship = false }) => (
  <div
    onClick={() => onSelect(evt)}
    className={`group relative flex flex-col justify-between rounded-[28px] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 cursor-pointer p-6 sm:p-7 pb-6 sm:pb-7 ${
      isFlagship
        ? 'flagship-card'
        : 'bg-[#0E0F14]/90 hover:bg-[#14161F]/95 border border-white/[0.08] hover:border-[#C9A96E]/50 hover:shadow-[0_24px_50px_rgba(0,0,0,0.6)]'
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
    <div className={`relative z-[3] w-full aspect-[4/5] rounded-[20px] overflow-hidden bg-[#060709] flex items-center justify-center mb-6 transition-all duration-500 ${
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
        className="relative z-10 max-w-full max-h-full object-contain p-1 rounded-xl group-hover:scale-[1.04] transition-transform duration-500 drop-shadow-xl"
      />
    </div>
    {/* Title Bar */}
    <div className="relative z-[3] w-full flex items-center justify-between px-2 pt-1 pb-1">
      <h3 className="text-[20px] sm:text-[22px] font-bold text-white tracking-tight group-hover:text-[#FBBF24] transition-colors leading-snug pr-4">
        {evt.title}
      </h3>
      <div className={`w-10 h-10 rounded-full text-[#94A3B8] group-hover:text-black flex items-center justify-center transition-all duration-300 group-hover:scale-110 shrink-0 shadow-md ${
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
            className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/[0.08] hover:bg-white/[0.18] border border-white/[0.12] flex items-center justify-center text-[#A39D96] hover:text-white transition-all cursor-pointer hover:scale-105"
          >
            <X size={20} />
          </button>



          {/* Modal Inner Scroll Area */}
          <div
            className="overflow-y-auto no-scrollbar p-6 sm:p-10 lg:p-14 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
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
                  <div className="flex items-center justify-center gap-2 flex-wrap text-[0.65rem] sm:text-xs font-bold tracking-[0.2em] uppercase text-center">
                    <span className="text-[#FBBF24]">{displayEvent.dateBadge}</span>
                    <span className="text-[#A39D96]/40">•</span>
                    <span className="text-[#A39D96]">{displayEvent.subtitle}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-[1.75] max-w-[560px] font-normal m-0 text-center mx-auto">
                  {displayEvent.description}
                </p>

                {/* Key Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 w-full my-2">
                  {displayEvent.features.map(({ icon: Icon, label, color, bg }) => (
                    <div key={label} className="flex items-center justify-center gap-2.5 py-0.5">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: bg }}>
                        <Icon size={15} color={color} />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-[#E2E8F0]">{label}</span>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-3 border-t border-white/[0.08] w-full">
                  {displayEvent.stats.map(({ value, label }, idx) => (
                    <div key={label} className={`flex-1 text-center ${idx < displayEvent.stats.length - 1 ? 'border-r border-white/[0.08]' : ''}` }>
                      <p className="text-base sm:text-lg font-bold text-white tracking-tight mb-0.5">{value}</p>
                      <p className="text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8E877F]">{label}</p>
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
              <div className="relative w-full h-[360px] sm:h-[480px] lg:h-[580px] rounded-3xl overflow-hidden bg-[#040507] border border-white/[0.10] shadow-2xl flex items-center justify-center p-3.5 group">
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
                    <button onClick={handlePrevImg} aria-label="Previous photo" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 hover:bg-black/90 text-white/80 hover:text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg hover:scale-110 active:scale-95 z-10">
                      <ChevronLeft size={18} />
                    </button>
                    <button onClick={handleNextImg} aria-label="Next photo" className="absolute right-3.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 hover:bg-black/90 text-white/80 hover:text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg hover:scale-110 active:scale-95 z-10">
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
              'RL Workshop', 'LLM Workshop', 'The RAG Workshop',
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
