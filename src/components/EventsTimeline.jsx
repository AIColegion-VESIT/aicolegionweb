import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Calendar, 
  MapPin, 
  ArrowUpRight, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ExternalLink,
  Tag
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ═══════════════════════════════════════════════════════════════
//                      EXACT EVENT DATA
// ═══════════════════════════════════════════════════════════════

export const EVENTS_DATA = [
  {
    id: 'vector-and-voices',
    name: 'Vector & Voices',
    status: 'upcoming',
    month: 'Upcoming',
    year: '2025',
    dateBadge: 'Coming Soon',
    category: 'Flagship Event',
    description: 'An exciting upcoming event by AI CoLegion. Stay tuned for more details!',
    images: [
      {
        type: 'Poster',
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
        alt: 'Vector & Voices Poster'
      },
      {
        type: 'Photo',
        url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
        alt: 'Vector & Voices Photo'
      }
    ],
    registrationLink: '#register'
  },
  {
    id: 'llm-council',
    name: 'LLM Council',
    status: 'past',
    month: 'February',
    year: '2026',
    dateBadge: '25th & 26th February 2026',
    category: 'LLM Workshop',
    description: 'AI CoLegion organized a two-day workshop, LLM Council, on February 25–26, 2026, featuring Nidhi Salian, Soumya Naik, Shreya Dandekar, and Fahad Bhati (SE-AIDS) as speakers. The workshop introduced students to the evolution of AI, ML, Deep Learning, and Large Language Models, along with concepts such as Top-K, Top-P, hallucinations, tokenization, embeddings, prompting, fine-tuning, and temperature. Participants also explored the LLM Council architecture, where multiple LLMs independently generate and anonymously review responses before a final “Chairman” model synthesizes the best answer. With 82 registrations, including students and faculty, the session successfully combined conceptual learning with practical insights, encouraging participants to explore the growing applications of LLMs in real-world scenarios.',
    images: [
      {
        type: 'Poster',
        url: '/events/llm-council-poster.png',
        alt: 'LLM Council Workshop Poster'
      }
    ],
    registrationLink: null
  },
  {
    id: 'hack-ai-thon-4',
    name: 'HACK-AI-THON 4.0',
    status: 'past',
    month: 'February',
    year: '2026',
    dateBadge: '31st Jan – 2nd Feb 2026',
    category: 'Hackathon 4.0',
    description: 'This 24-hour online hackathon encouraged real-world AI solution development. Dr. Anjali Yeole delivered the opening address. After problem statements were released, teams worked intensively with mentoring support. Shortlisted teams presented offline on February 2, 2026. Results: PS1: Winner - Team ByteBlazers; Runner-up - Team Data Dynamo. PS2: Winner - Team Ruby; Runner-up - Team Genesis.',
    images: [
      {
        type: 'Poster',
        url: '/events/hack-ai-thon-4-poster.png',
        alt: 'HACK-AI-THON 4.0 Poster'
      },
      {
        type: 'Photo',
        url: '/events/hack-ai-thon-4-presentation.jpg',
        alt: 'HACK-AI-THON 4.0 Offline Jury Presentation'
      }
    ],
    registrationLink: null
  },
  {
    id: 'success-diaries-2025',
    name: 'Success Diaries 2025',
    status: 'past',
    month: 'September',
    year: '2025',
    dateBadge: '25th September 2025',
    category: 'Career Guidance',
    description: 'Held on September 25, 2025, the event featured an interactive panel with final-year students Ayush Bangar, Chinmay Chaudhari, Anushka Shahane, and Mayur Jadhav. They shared insights on competitive programming, hackathons, open source, placements, and entrepreneurship, offering practical guidance on career growth, academics, and opportunities.',
    images: [
      {
        type: 'Poster',
        url: '/events/success-diaries-2025-poster.jpg',
        alt: 'Success Diaries 2025 Poster'
      },
      {
        type: 'Photo',
        url: '/events/success-diaries-2025-session.png',
        alt: 'Success Diaries 2025 Senior Panel Discussion'
      }
    ],
    registrationLink: null
  },
  {
    id: 'mind-mesh',
    name: 'Mind Mesh',
    status: 'past',
    month: 'August',
    year: '2025',
    dateBadge: '20th & 21st August 2025',
    category: 'The RAG Workshop',
    description: "AI CoLegion's MIND MESH workshop introduced participants to Agentic RAG. Attendees learned about RAG concepts, embedding models, vector databases, and AI agents, gaining hands-on experience building projects with PDF loaders, retrievers, live chat systems, and collaborative AI agents for complex tasks.",
    images: [
      {
        type: 'Poster',
        url: '/events/mind-mesh-poster.png',
        fallback: 'https://images.unsplash.com/photo-1677442136019-21780ecad979?w=800&auto=format&fit=crop&q=80',
        alt: 'Mind Mesh: The RAG Workshop Poster'
      },
      {
        type: 'Photo',
        url: '/events/mind-mesh-photo.png',
        fallback: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80',
        alt: 'Mind Mesh Live Session Presentation'
      }
    ],
    registrationLink: null
  },
  {
    id: 'pacverse',
    name: 'PACVERSE',
    status: 'past',
    month: 'August',
    year: '2025',
    dateBadge: '13th & 14th August 2025',
    category: 'RL Workshop',
    description: 'PACVERSE organized a two-day learning-based workshop on Machine Learning and Reinforcement Learning using the familiar game of Pac-Man. The session introduced Supervised, Unsupervised, and Reinforcement Learning, highlighting how an AI agent learns through interaction with its environment using the cycle of State → Action → Reward → Policy Update. Day 1 focused on the fundamentals of Reinforcement Learning, including agents, environments, states, actions, rewards, episodes, and policies. Day 2 introduced Q-Learning, covering Q-values, Q-tables, value updates, exploration, exploitation, and the ε-Greedy strategy. By connecting theory with the Pac-Man game, PACVERSE provided participants with an engaging and practical understanding of how AI agents learn and make decisions.',
    images: [
      {
        type: 'Poster',
        url: '/events/pacverse-poster.png',
        alt: 'PACVERSE Reinforcement Learning Workshop Poster'
      },
      {
        type: 'Photo',
        url: '/events/pacverse-session.jpg',
        alt: 'PACVERSE Workshop Lab Session'
      }
    ],
    registrationLink: null
  },
  {
    id: 'nvidia-fundamentals',
    name: 'NVIDIA Fundamentals of Deep Learning (AI&DS)',
    status: 'past',
    month: null, // Sub-node between Aug and Mar 2025
    year: '2025',
    dateBadge: 'Mid 2025',
    category: 'NVIDIA Workshop',
    description: 'The AI & DS Department, with AI CoLegion-VESIT, held a Fundamentals of Deep Learning workshop exclusively for AI & DS TE students, led by Professor Sangeeta Oswal. Participants learned deep learning concepts, CNNs, PyTorch, transfer learning, and NLP, and completed a hands-on project on fruit classification, gaining practical skills and confidence for future AI projects.',
    images: [
      {
        type: 'Poster',
        url: '/events/nvidia-deep-learning-poster.jpg',
        alt: 'NVIDIA Fundamentals of Deep Learning Workshop Poster'
      },
      {
        type: 'Photo',
        url: '/events/nvidia-deep-learning-session.png',
        alt: 'NVIDIA Fundamentals of Deep Learning Session with Prof. Sangeeta Oswal'
      }
    ],
    registrationLink: null
  },
  {
    id: 'hack-ai-thon-3',
    name: 'HACK-AI-THON 3',
    status: 'past',
    month: 'March',
    year: '2025',
    dateBadge: 'March 2025',
    category: 'Hackathon 3.0',
    description: 'Hack-AI-Thon 3.0 was an AI/ML-based hackathon that challenged students with two advanced problem statements: The AI Entity Awakens (Avatar) for real-time voice, text, and avatar interaction, and The AI Sentinel of Knowledge (Bot) for intelligent, ERP-integrated knowledge management. The event included abstract submissions, prototype evaluations, and final offline presentations before the jury.',
    images: [
      {
        type: 'Poster',
        url: '/events/hack-ai-thon-3-presentation.png',
        alt: 'HACK-AI-THON 3 Poster'
      },
      {
        type: 'Photo',
        url: '/events/hack-ai-thon-3-poster.jpg',
        alt: 'HACK-AI-THON 3 Jury Presentation'
      }
    ],
    registrationLink: null
  },
  {
    id: 'skill-development-program',
    name: 'Skill Development Program',
    status: 'past',
    month: 'February',
    year: '2025',
    dateBadge: 'February 2025',
    category: 'Flutter & Supabase',
    description: 'The AI Colegion Club, in collaboration with the AI & DS Department, organized a two-day Mobile App Development with Flutter workshop. Students learned the complete process of app creation, from UI/UX design to backend integration with Supabase, and developed a functional expense tracker. The hands-on training enhanced their technical skills, problem-solving, and confidence in building scalable mobile applications.',
    images: [
      {
        type: 'Poster',
        url: '/events/skill-dev-program-poster.png',
        alt: 'Skill Development Program Poster'
      },
      {
        type: 'Photo',
        url: '/events/skill-dev-program-workshop.png',
        alt: 'Skill Development Program Photo'
      }
    ],
    registrationLink: null
  },
  {
    id: 'winter-school',
    name: 'Winter School',
    status: 'past',
    month: 'January',
    year: '2025',
    dateBadge: 'January 2025',
    category: 'ML Foundation',
    description: "AI Colegion organized a two-day Machine Learning workshop, 'Winter School,' designed to provide students with a strong foundation in ML concepts. Participants explored Regression, Classification, and Clustering through hands-on projects like laptop price prediction and a Spotify song recommender. The beginner-friendly, interactive sessions enhanced their technical skills, problem-solving, and confidence in building and deploying ML models.",
    images: [
      {
        type: 'Poster',
        url: '/events/winter-school-poster.png',
        alt: 'Winter School Poster'
      },
      {
        type: 'Photo',
        url: '/events/winter-school-session.png',
        alt: 'Winter School Session'
      }
    ],
    registrationLink: null
  },
  {
    id: 'clash-of-coders',
    name: 'Clash of Coders',
    status: 'past',
    month: 'January',
    year: '2025',
    dateBadge: 'January 2025',
    category: 'DSA Coding Contest',
    description: 'AI CoLegion VESIT organized Clash of Coders, a DSA coding contest on HackerRank for AI & DS students, aimed at strengthening problem-solving skills, DSA fundamentals, and interview preparation. Participants tackled easy to medium-level challenges in a competitive environment, with winners receiving Certificates of Achievement and all participants awarded certificates. The event fostered coding excellence, analytical thinking, and technical growth within the community.',
    images: [
      {
        type: 'Poster',
        url: '/events/clash-of-coders-poster.png',
        alt: 'Clash of Coders Poster'
      },
      {
        type: 'Photo',
        url: '/events/clash-of-coders-platform.png',
        alt: 'Clash of Coders Platform'
      }
    ],
    registrationLink: null
  },
  {
    id: 'virtual-minds',
    name: 'Virtual Minds',
    status: 'past',
    month: 'October',
    year: '2024',
    dateBadge: 'October 2024',
    category: 'AI Agent Workshop',
    description: "AI CoLegion VESIT organized the 'Virtual Minds: AI Agent Development Workshop', where participants explored the fundamentals of AI agents, Crew AI, and their distinction from conversational AI systems. Through hands-on projects, attendees worked with multiple LLMs and tools, gaining practical experience in AI agent development. The interactive, project-based sessions enhanced their technical skills, broadened their understanding of real-world applications, and equipped them with the confidence to pursue advanced AI projects.",
    images: [
      {
        type: 'Poster',
        url: '/events/virtual-minds-poster.png',
        alt: 'Virtual Minds Poster'
      },
      {
        type: 'Photo',
        url: '/events/virtual-minds-lab.png',
        alt: 'Virtual Minds Photo'
      }
    ],
    registrationLink: null
  },
  {
    id: 'success-diaries',
    name: 'Success Diaries',
    status: 'past',
    month: 'September',
    year: '2024',
    dateBadge: 'September 2024',
    category: 'Career Guidance',
    description: 'AI CoLegion VESIT organized Success Diaries, an interactive guidance session featuring final-year speakers who shared insights on career paths like GSoC, GATE, and placements. Participants gained strategies for resume building, portfolio development, and interview preparation, along with clarity on competitive opportunities through a productive Q&A. The session equipped students with actionable roadmaps, boosting their confidence and readiness for academic and professional growth.',
    images: [
      {
        type: 'Poster',
        url: '/events/success-diaries-auditorium.png',
        alt: 'Success Diaries Poster'
      },
      {
        type: 'Photo',
        url: '/events/success-diaries-poster.jpg',
        alt: 'Success Diaries Auditorium Session'
      }
    ],
    registrationLink: null
  }
];

// ═══════════════════════════════════════════════════════════════
//                      FILTER TABS COMPONENT
// ═══════════════════════════════════════════════════════════════

export const FilterTabs = ({ activeTab, onTabChange, counts }) => {
  const tabs = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'upcoming', label: 'Upcoming', count: counts.upcoming },
    { id: 'past', label: 'Past', count: counts.past }
  ];

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '56px' }}>
      <div 
        role="tablist"
        aria-label="Event category filter"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 8px',
          borderRadius: '9999px',
          border: '1px solid #2A2A3A',
          background: '#0F0F1A',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)'
        }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 20px',
                borderRadius: '9999px',
                fontSize: '14px',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#08080F' : '#A0A0B8',
                background: isActive ? '#00D4FF' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: isActive ? '0 0 16px rgba(0, 212, 255, 0.4)' : 'none'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.color = '#FFFFFF';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.color = '#A0A0B8';
              }}
            >
              <span>{tab.label}</span>
              <span 
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '2px 7px',
                  borderRadius: '9999px',
                  background: isActive ? '#08080F' : '#161622',
                  color: isActive ? '#00D4FF' : '#6B6B80',
                  border: isActive ? 'none' : '1px solid #2A2A3A'
                }}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
//                      EVENT CARD COMPONENT
// ═══════════════════════════════════════════════════════════════

export const EventCard = ({
  event,
  isLeft = false,
  onRegister,
  cardRef,
  imageRefs
}) => {
  const isUpcoming = event.status === 'upcoming';

  return (
    <article
      ref={cardRef}
      data-card-id={event.id}
      data-align={isLeft ? 'left' : 'right'}
      className="event-card"
      style={{
        background: '#0F0F1A',
        border: '1px solid #2A2A3A',
        borderRadius: '20px',
        padding: '28px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
        transition: 'border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {/* 1. Date Pill Badge & Year Indicator */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {isUpcoming ? (
          <span 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '9999px',
              fontSize: '13px',
              fontWeight: 600,
              background: '#221310',
              color: '#FF6B35',
              border: '1px solid #FF6B35'
            }}
          >
            <Sparkles size={14} color="#FF6B35" />
            Coming Soon
          </span>
        ) : (
          <span 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '9999px',
              fontSize: '13px',
              fontWeight: 600,
              background: '#161622',
              color: '#00D4FF',
              border: '1px solid #2A2A3A'
            }}
          >
            <Calendar size={14} color="#00D4FF" />
            <time dateTime={event.year}>{event.dateBadge}</time>
          </span>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#6B6B80', fontFamily: 'monospace' }}>
          <Clock size={13} />
          <span>{event.year}</span>
        </div>
      </div>

      {/* 2. Event Title */}
      <h3 
        style={{
          fontSize: 'clamp(22px, 2.5vw, 32px)',
          fontWeight: 700,
          color: '#FFFFFF',
          letterSpacing: '-0.02em',
          lineHeight: 1.25,
          marginBottom: '14px',
          wordBreak: 'break-word'
        }}
      >
        {event.name}
      </h3>

      {/* 3. Description Paragraph */}
      <p 
        style={{
          fontSize: '15px',
          fontWeight: 400,
          lineHeight: 1.6,
          color: '#A0A0B8',
          marginBottom: '22px'
        }}
      >
        {event.description}
      </p>

      {/* 4. 2-Image Grid (Poster + Photo) */}
      {event.images && event.images.length > 0 && (
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '12px',
            marginBottom: '22px'
          }}
        >
          {event.images.map((img, imgIdx) => (
            <div
              key={imgIdx}
              style={{
                position: 'relative',
                aspectRatio: '16 / 9',
                borderRadius: '12px',
                overflow: 'hidden',
                background: '#161622',
                border: '1px solid rgba(42, 42, 58, 0.7)'
              }}
            >
              <img
                ref={(el) => {
                  if (imageRefs && imageRefs.current) {
                    const key = `${event.id}-img-${imgIdx}`;
                    imageRefs.current[key] = el;
                  }
                }}
                src={img.url}
                alt={img.alt}
                loading="lazy"
                onError={(e) => {
                  if (img.fallback && e.currentTarget.src !== img.fallback) {
                    e.currentTarget.src = img.fallback;
                  }
                }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.5s ease-out'
                }}
              />
              <span 
                style={{
                  position: 'absolute',
                  bottom: '8px',
                  left: '8px',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  background: 'rgba(8, 8, 15, 0.9)',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: '#A0A0B8',
                  textTransform: 'uppercase',
                  border: '1px solid #2A2A3A',
                  pointerEvents: 'none'
                }}
              >
                {img.type}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* 5. Action Button Row */}
      <div 
        style={{
          paddingTop: '16px',
          borderTop: '1px solid rgba(42, 42, 58, 0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        {isUpcoming ? (
          <button
            onClick={() => onRegister && onRegister(event)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px 24px',
              borderRadius: '12px',
              background: '#00D4FF',
              color: '#08080F',
              fontWeight: 700,
              fontSize: '14px',
              letterSpacing: '0.02em',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0, 212, 255, 0.3)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.filter = 'brightness(1.15)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = 'none';
              e.currentTarget.style.transform = 'none';
            }}
          >
            <span>Register Now</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </button>
        ) : (
          event.id === 'mind-mesh' ? (
            <Link
              to="/events/mind-mesh"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '10px 20px',
                borderRadius: '12px',
                background: 'transparent',
                border: '1px solid #2A2A3A',
                color: '#FFFFFF',
                fontWeight: 500,
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#00D4FF';
                e.currentTarget.style.color = '#00D4FF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#2A2A3A';
                e.currentTarget.style.color = '#FFFFFF';
              }}
            >
              <span>View Details</span>
              <ExternalLink size={14} />
            </Link>
          ) : (
            <button
              onClick={() => onRegister && onRegister(event)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '10px 20px',
                borderRadius: '12px',
                background: 'transparent',
                border: '1px solid #2A2A3A',
                color: '#FFFFFF',
                fontWeight: 500,
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#00D4FF';
                e.currentTarget.style.color = '#00D4FF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#2A2A3A';
                e.currentTarget.style.color = '#FFFFFF';
              }}
            >
              <span>View Details</span>
              <ExternalLink size={14} />
            </button>
          )
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#6B6B80' }}>
          <CheckCircle2 size={14} color="#00D4FF" />
          <span>AI CoLegion Official</span>
        </div>
      </div>
    </article>
  );
};

// ═══════════════════════════════════════════════════════════════
//                      TIMELINE OPPOSITE SIDE INFO
// ═══════════════════════════════════════════════════════════════

const TimelineSideBanner = ({ event, isLeft, labelRef }) => {
  return (
    <div
      ref={labelRef}
      data-align={isLeft ? 'left' : 'right'}
      className="timeline-side-banner"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isLeft ? 'flex-start' : 'flex-end',
        textAlign: isLeft ? 'left' : 'right',
        padding: '24px 32px',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {event.month && (
        <div
          style={{
            fontSize: '14px',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#00D4FF',
            marginBottom: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span>{event.month} {event.year}</span>
        </div>
      )}

      {event.category && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '9999px',
            background: '#161622',
            border: '1px solid #2A2A3A',
            color: '#A0A0B8',
            fontSize: '12px',
            fontWeight: 500,
            marginBottom: '10px'
          }}
        >
          <Tag size={12} color="#00D4FF" />
          <span>{event.category}</span>
        </div>
      )}

      <div style={{ fontSize: '12px', color: '#6B6B80', maxWidth: '280px', lineHeight: 1.5 }}>
        {event.status === 'upcoming' ? 'Flagship upcoming community milestone' : 'Completed curriculum chapter'}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
//                      MAIN TIMELINE COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function EventsTimeline({ 
  events = EVENTS_DATA, 
  onRegister = (evt) => console.log('Event clicked:', evt) 
}) {
  const [activeTab, setActiveTab] = useState('all');

  // GSAP animation references
  const containerRef = useRef(null);
  const timelineTrackRef = useRef(null);
  const progressBarRef = useRef(null);
  const cardsRef = useRef([]);
  const nodesRef = useRef([]);
  const labelsRef = useRef([]);
  const imageRefs = useRef({});
  const idleTweensRef = useRef([]);

  // Counts for tabs
  const counts = useMemo(() => {
    return {
      all: events.length,
      upcoming: events.filter((e) => e.status === 'upcoming').length,
      past: events.filter((e) => e.status === 'past').length
    };
  }, [events]);

  // Filtered events
  const filteredEvents = useMemo(() => {
    return events.filter((evt) => {
      if (activeTab === 'upcoming') return evt.status === 'upcoming';
      if (activeTab === 'past') return evt.status === 'past';
      return true;
    });
  }, [activeTab, events]);

  // Tab switch animation
  const handleTabChange = (newTab) => {
    if (newTab === activeTab) return;

    const cards = containerRef.current?.querySelectorAll('.event-card');
    const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!cards || cards.length === 0 || prefersReducedMotion) {
      setActiveTab(newTab);
      return;
    }

    gsap.to(cards, {
      scale: 0.95,
      opacity: 0,
      duration: 0.25,
      stagger: 0.02,
      ease: 'power2.in',
      onComplete: () => {
        setActiveTab(newTab);
      }
    });
  };

  // Master GSAP Setup
  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isMobile = window.innerWidth < 1024;

      idleTweensRef.current.forEach((t) => t && t.kill && t.kill());
      idleTweensRef.current = [];

      if (prefersReducedMotion) {
        if (progressBarRef.current) gsap.set(progressBarRef.current, { scaleY: 1 });
        nodesRef.current.forEach((n) => n && gsap.set(n, { scale: 1, opacity: 1 }));
        labelsRef.current.forEach((l) => l && gsap.set(l, { opacity: 1, x: 0 }));
        cardsRef.current.forEach((c) => c && gsap.set(c, { opacity: 1, x: 0, y: 0, scale: 1, rotateZ: 0 }));
        return;
      }

      // 1. Progress line draw
      if (progressBarRef.current && timelineTrackRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineTrackRef.current,
              start: 'top 70%',
              end: 'bottom 85%',
              scrub: true,
              invalidateOnRefresh: true,
            }
          }
        );
      }

      // 2. Month nodes entrance
      nodesRef.current.forEach((nodeEl) => {
        if (!nodeEl) return;
        gsap.fromTo(
          nodeEl,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: nodeEl,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });

      // 3. Labels / side banner reveal
      labelsRef.current.forEach((labelEl) => {
        if (!labelEl) return;
        const isLeft = labelEl.getAttribute('data-align') === 'left';
        const startX = isMobile ? 30 : isLeft ? -40 : 40;

        gsap.fromTo(
          labelEl,
          { opacity: 0, x: startX },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: labelEl,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });

      // 4. Cards entrance + Idle float
      cardsRef.current.forEach((cardEl) => {
        if (!cardEl) return;
        const isLeft = cardEl.getAttribute('data-align') === 'left';
        
        const startX = isMobile ? 50 : isLeft ? -70 : 70;
        const startY = isMobile ? 20 : 30;
        const startRotate = isMobile ? 0 : isLeft ? -1 : 1;

        gsap.fromTo(
          cardEl,
          {
            opacity: 0,
            x: startX,
            y: startY,
            rotateZ: startRotate,
            scale: 0.96
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotateZ: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardEl,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            onComplete: () => {
              const floatRange = isMobile ? 2 : 4;
              const floatDuration = 5 + (Math.random() * 0.8 - 0.4);
              const randomDelay = Math.random() * 1.5;

              const idleTween = gsap.to(cardEl, {
                y: `+=${floatRange}`,
                duration: floatDuration,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                delay: randomDelay
              });
              idleTweensRef.current.push(idleTween);
            }
          }
        );

        // Hover micro-interactions
        const onMouseEnter = () => {
          gsap.to(cardEl, {
            y: -8,
            borderColor: '#00D4FF',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        };

        const onMouseLeave = () => {
          gsap.to(cardEl, {
            y: 0,
            borderColor: '#2A2A3A',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        };

        cardEl.addEventListener('mouseenter', onMouseEnter);
        cardEl.addEventListener('mouseleave', onMouseLeave);
      });

      // 5. Parallax for images
      if (!isMobile) {
        Object.values(imageRefs.current).forEach((imgEl) => {
          if (!imgEl) return;
          gsap.fromTo(
            imgEl,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: imgEl.closest('.event-card') || imgEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              }
            }
          );
        });
      }

      // 6. Tab switch in animation
      const visibleCards = containerRef.current?.querySelectorAll('.event-card');
      if (visibleCards && visibleCards.length > 0) {
        gsap.fromTo(
          visibleCards,
          { scale: 0.95, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            stagger: 0.05,
            ease: 'power2.out'
          }
        );
      }

      ScrollTrigger.refresh();
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [filteredEvents]);

  return (
    <section
      id="events"
      ref={containerRef}
      aria-label="AI CoLegion VESIT Events Timeline"
      style={{
        width: '100%',
        backgroundColor: '#08080F',
        color: '#FFFFFF',
        padding: '96px 0',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Inter', sans-serif",
        boxSizing: 'border-box'
      }}
    >
      <div 
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          position: 'relative',
          boxSizing: 'border-box'
        }}
      >
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '9999px',
              fontSize: '12px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              background: '#161622',
              color: '#00D4FF',
              border: '1px solid #2A2A3A',
              marginBottom: '16px'
            }}
          >
            <Sparkles size={14} color="#00D4FF" />
            <span>Curriculum &amp; Milestones</span>
          </div>
          
          <h2 
            style={{
              fontSize: 'clamp(40px, 6vw, 72px)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              color: '#FFFFFF',
              marginBottom: '16px'
            }}
          >
            Events
          </h2>
          
          <p 
            style={{
              maxWidth: '640px',
              margin: '0 auto',
              fontSize: '16px',
              color: '#A0A0B8',
              lineHeight: 1.6,
              fontWeight: 400
            }}
          >
            Explore AI CoLegion’s flagship workshops, hackathons, and masterclasses driving student innovation and practical AI engineering.
          </p>
        </div>

        {/* Filter Bar */}
        <FilterTabs
          activeTab={activeTab}
          onTabChange={handleTabChange}
          counts={counts}
        />

        {/* Timeline Container */}
        <div 
          ref={timelineTrackRef}
          style={{
            position: 'relative',
            width: '100%',
            minHeight: '300px',
            marginTop: '32px',
            paddingBottom: '32px',
            boxSizing: 'border-box'
          }}
        >
          {/* Vertical Spine */}
          <div 
            className="timeline-spine"
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: '2px',
              backgroundColor: '#2A2A3A',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 1
            }}
            aria-hidden="true"
          >
            {/* GSAP Scrub Progress Fill */}
            <div
              ref={progressBarRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: '#00D4FF',
                transformOrigin: 'top center',
                boxShadow: '0 0 12px #00D4FF'
              }}
            />
          </div>

          {/* Events List */}
          <div 
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '96px',
              position: 'relative',
              zIndex: 10
            }}
          >
            {filteredEvents.map((event, idx) => {
              const isLeft = idx % 2 === 0;
              const isPast = event.status === 'past';

              return (
                <div
                  key={event.id}
                  className="timeline-row"
                  style={{
                    position: 'relative',
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxSizing: 'border-box'
                  }}
                >
                  {/* Left Column (46% width) */}
                  <div 
                    className="timeline-col-left"
                    style={{
                      width: '46%',
                      display: 'flex',
                      justifyContent: isLeft ? 'flex-start' : 'flex-end',
                      boxSizing: 'border-box'
                    }}
                  >
                    {isLeft ? (
                      <EventCard
                        event={event}
                        isLeft={true}
                        onRegister={onRegister}
                        cardRef={(el) => (cardsRef.current[idx] = el)}
                        imageRefs={imageRefs}
                      />
                    ) : (
                      <TimelineSideBanner
                        event={event}
                        isLeft={false}
                        labelRef={(el) => (labelsRef.current[idx] = el)}
                      />
                    )}
                  </div>

                  {/* Center Node Dot */}
                  <div
                    className="timeline-node-dot"
                    style={{
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      zIndex: 20,
                      pointerEvents: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <div
                      ref={(el) => (nodesRef.current[idx] = el)}
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        backgroundColor: isPast ? '#00D4FF' : '#08080F',
                        border: isPast ? 'none' : '2px solid #2A2A3A',
                        boxShadow: isPast ? '0 0 14px rgba(0, 212, 255, 0.6)' : 'none',
                        transition: 'transform 0.3s ease'
                      }}
                    />
                  </div>

                  {/* Right Column (46% width) */}
                  <div 
                    className="timeline-col-right"
                    style={{
                      width: '46%',
                      display: 'flex',
                      justifyContent: !isLeft ? 'flex-start' : 'flex-start',
                      boxSizing: 'border-box'
                    }}
                  >
                    {!isLeft ? (
                      <EventCard
                        event={event}
                        isLeft={false}
                        onRegister={onRegister}
                        cardRef={(el) => (cardsRef.current[idx] = el)}
                        imageRefs={imageRefs}
                      />
                    ) : (
                      <TimelineSideBanner
                        event={event}
                        isLeft={true}
                        labelRef={(el) => (labelsRef.current[idx] = el)}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Pill */}
        <div style={{ marginTop: '64px', textAlign: 'center' }}>
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 20px',
              borderRadius: '12px',
              background: '#0F0F1A',
              border: '1px solid #2A2A3A',
              fontSize: '13px',
              color: '#A0A0B8'
            }}
          >
            <MapPin size={14} color="#00D4FF" />
            <span>AI &amp; DS Department, VESIT • Mumbai, India</span>
          </div>
        </div>

      </div>

      {/* Responsive Breakpoint CSS */}
      <style>{`
        @media (max-width: 900px) {
          .timeline-spine {
            left: 20px !important;
            transform: none !important;
          }
          .timeline-node-dot {
            left: 20px !important;
            transform: translateX(-50%) !important;
          }
          .timeline-row {
            flex-direction: column !important;
            align-items: flex-start !important;
            padding-left: 48px !important;
          }
          .timeline-col-left, .timeline-col-right {
            width: 100% !important;
            justify-content: flex-start !important;
          }
          .timeline-side-banner {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
