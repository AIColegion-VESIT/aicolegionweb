// src/data/upcomingEventData.js
// Dynamic data model for the single nearest upcoming event.
// Configured to be modular and reusable for future events.

export const upcomingEvent = {
  id: 'hack-ai-thon-5',
  title: 'HACK-AI-THON 5.0',
  tagline: 'OUR FLAGSHIP AI HACKATHON',
  eyebrow: 'FLAGSHIP EVENT · COMING SOON',
  headlineLine1: 'HACK-AI-THON 5.0',
  headlineLine2: 'COMING SOON.',
  description: 'Our flagship AI hackathon is returning bigger and bolder. Get ready to build, innovate, and compete on real-world AI challenges.',
  
  // Date & Time Metadata
  dateDisplay: 'Date, Time & Venue',
  dayDisplay: 'To Be Announced Soon',
  timeDisplay: null,
  venueDisplay: null,
  
  // ISO Dates for status calculation
  startDate: null,
  endDate: null,
  
  // Artwork & Links
  posterImage: null,
  registrationUrl: null,
  
  // Status: 'upcoming' | 'closed' | 'today' | 'passed'
  status: 'upcoming',
  
  // Right Column Context
  contextHeadingLine1: 'FLAGSHIP',
  contextHeadingLine2: 'INNOVATION,',
  contextHeadingLine3: 'REDEFINED.',
  contextDescription: 'Stay tuned for problem statements, prize pools, mentorship tracks, and registration details for Hack-AI-Thon 5.0.',
  
  pillars: [
    { key: 'tech', label: 'AI Innovation', desc: 'Real-world problem statements & cutting-edge AI builds' },
    { key: 'community', label: 'Collaboration', desc: 'Teams of builders mentored by industry & senior leads' },
    { key: 'impact', label: 'Flagship Scale', desc: 'Our premier hackathon — details & dates dropping soon' },
  ],
  
  closingTagline1: 'HACK-AI-THON 5.0',
  closingTagline2: 'COMING SOON',
};
