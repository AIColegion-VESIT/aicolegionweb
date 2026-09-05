// src/App.jsx
// Root application — single persistent Navbar outside AnimatePresence prevents
// it from being re-mounted or animated during route transitions.
import './utils/gsapConfig.js';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ScrollTrigger } from './utils/gsapConfig.js';
import PageTransition from './components/PageTransition';
import Navbar from './landing/Navbar';
import HomePage from './pages/HomePage';
import EventsDashboardPage from './pages/EventsDashboardPage';
import AboutPage from './pages/AboutPage';
import TeamPage from './pages/TeamPage';
import CouncilPage from './council';
import ContactPage from './pages/ContactPage';
import RegisterPage from './pages/RegisterPage';
import EventDetailsPage from './pages/EventDetailsPage';
import MindMeshDetailPage from './pages/MindMeshDetailPage';
import LoadingScreen from './loading/LoadingScreen';

// Scroll to top and refresh ScrollTrigger on route change
const ScrollReset = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const rafId = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
    }, 120);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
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
    <span style={{ fontFamily: 'var(--font-primary)', fontSize: '6rem', fontWeight: 700, letterSpacing: '-0.04em', color: 'var(--border)', lineHeight: 1 }}>
      404
    </span>
    <h1 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
      Page Not Found
    </h1>
    <p style={{ color: 'var(--text-muted)', maxWidth: '360px' }}>
      The page you&apos;re looking for doesn&apos;t exist. Head back home and keep exploring.
    </p>
    <a href="/" className="btn btn-primary" style={{ marginTop: '8px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '12px 28px' }}>
      Back to Home
    </a>
  </div>
);

// Animated routes — separate component so useLocation() is inside BrowserRouter
const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/"                 element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/about"            element={<PageTransition><AboutPage /></PageTransition>} />
        <Route path="/events"           element={<PageTransition><EventsDashboardPage /></PageTransition>} />
        <Route path="/council"          element={<PageTransition><CouncilPage /></PageTransition>} />
        <Route path="/team"             element={<PageTransition><TeamPage /></PageTransition>} />
        <Route path="/contact"          element={<PageTransition><ContactPage /></PageTransition>} />
        <Route path="/register"         element={<PageTransition><RegisterPage /></PageTransition>} />
        <Route path="/events/mind-mesh" element={<PageTransition><MindMeshDetailPage /></PageTransition>} />
        <Route path="/events/:eventId"  element={<PageTransition><EventDetailsPage /></PageTransition>} />
        <Route path="*"                 element={<PageTransition><NotFoundPage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = isLoading ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isLoading]);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <BrowserRouter>
        <ScrollReset />
        {/*
          Navbar is rendered HERE — outside AnimatePresence and outside every page.
          It is position:fixed in Navbar.jsx so it never participates in page layout
          or page transition animations. It stays perfectly still on every route.
        */}
        {!isLoading && <Navbar />}
        <AnimatedRoutes />
      </BrowserRouter>
    </>
  );
};

export default App;
