// src/App.jsx
// Root application with React Router routing, Lenis smooth scroll, and contextual cursor
import './utils/gsapConfig.js';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ScrollTrigger } from './utils/gsapConfig.js';
import SmoothScroll from './components/SmoothScroll';
import ContextualCursor from './components/ContextualCursor';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import AboutPage from './pages/AboutPage';
import TeamPage from './pages/TeamPage';
import RegisterPage from './pages/RegisterPage';
import EventDetailsPage from './pages/EventDetailsPage';

// Scroll to top and refresh ScrollTrigger on route change
const ScrollReset = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    // Refresh ScrollTriggers after route update
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname]);
  return null;
};

// Simple 404 page
const NotFoundPage = () => (
  <div
    style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-primary)',
      gap: '16px',
      textAlign: 'center',
      padding: '32px',
    }}
  >
    <span
      style={{
        fontFamily: 'var(--font-primary)',
        fontSize: '6rem',
        fontWeight: 700,
        letterSpacing: '-0.04em',
        color: 'var(--border)',
        lineHeight: 1,
      }}
    >
      404
    </span>
    <h1
      style={{
        fontSize: '1.5rem',
        fontWeight: 700,
        letterSpacing: '-0.02em',
        color: 'var(--text-primary)',
      }}
    >
      Page Not Found
    </h1>
    <p style={{ color: 'var(--text-muted)', maxWidth: '360px' }}>
      The page you&apos;re looking for doesn&apos;t exist. Head back home and keep exploring.
    </p>
    <a
      href="/"
      className="btn btn-primary"
      style={{ marginTop: '8px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '12px 28px' }}
    >
      Back to Home
    </a>
  </div>
);

const App = () => (
  <BrowserRouter>
    <SmoothScroll>
      <ContextualCursor />
      <ScrollReset />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/events/:eventId" element={<EventDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SmoothScroll>
  </BrowserRouter>
);

export default App;
