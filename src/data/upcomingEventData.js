// src/data/upcomingEventData.js
// Dynamic data model for the single nearest upcoming event.
// Configured to be modular and reusable for future events.

export const upcomingEvent = {
  id: 'synapse-2026',
  title: 'SYNAPSE 2026',
  tagline: 'IDEAS TODAY. IMPACT TOMORROW.',
  eyebrow: 'UPCOMING EVENT',
  headlineLine1: 'IDEAS MEET',
  headlineLine2: 'OPPORTUNITIES.',
  description: 'Join us for a flagship AI summit featuring hands-on agentic workflows, deep RAG architecture talks, and high-impact networking with tech visionaries.',
  
  // Date & Time Metadata
  dateDisplay: '28 SEPT 2026',
  dayDisplay: 'SUNDAY',
  timeDisplay: '10:00 AM – 5:00 PM IST',
  venueDisplay: 'VESIT Campus, Chembur, Mumbai',
  
  // ISO Dates for status calculation
  startDate: '2026-09-28T10:00:00+05:30',
  endDate: '2026-09-28T17:00:00+05:30',
  
  // Artwork & Links
  posterImage: '/upcomingevents/demoposter.png',
  registrationUrl: '/register',
  detailsUrl: '/events/mind-mesh',
  
  // Status: 'upcoming' | 'closed' | 'today' | 'passed'
  status: 'upcoming',
  
  // Right Column Context
  contextHeadingLine1: 'A DAY FOR',
  contextHeadingLine2: 'BUILDERS, THINKERS',
  contextHeadingLine3: 'AND DOERS.',
  contextDescription: 'Immerse yourself in deep-tech explorations, collaborate with ambitious creators, and transform your machine learning concepts into scalable applications.',
  
  pillars: [
    { key: 'tech', label: 'Technology', desc: 'Cutting-edge AI architectures & agentic systems' },
    { key: 'community', label: 'Community', desc: 'A vibrant ecosystem of ambitious student developers' },
    { key: 'impact', label: 'Real Impact', desc: 'Turning academic research into deployed software' },
  ],
  
  closingTagline1: 'SAME MINDS.',
  closingTagline2: 'A BRIGHTER TOMORROW.',
};
