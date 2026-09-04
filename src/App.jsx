// src/App.jsx
// Root application with React Router routing and fast native scrolling
import './utils/gsapConfig.js';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ScrollTrigger } from './utils/gsapConfig.js';
import HomePage from './pages/HomePage';
import EventsDashboardPage from './pages/EventsDashboardPage';
import AboutPage from './pages/AboutPage';
import TeamPage from './pages/TeamPage';
import RegisterPage from './pages/RegisterPage';
import EventDetailsPage from './pages/EventDetailsPage';
<<<<<<< HEAD
import LoadingScreen from './loading/LoadingScreen';
=======
import MindMeshDetailPage from './pages/MindMeshDetailPage';
>>>>>>> 002751aa24ec6db3215fbc7d78943ff82c1e7ad7

// Scroll to top and refresh ScrollTrigger on route change
const ScrollReset = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    // Refresh ScrollTriggers after route update
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 50);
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

<<<<<<< HEAD
const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <BrowserRouter>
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
      </BrowserRouter>
    </>
  );
};
=======
const App = () => (
  <BrowserRouter>
    <ScrollReset />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/events" element={<EventsDashboardPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/team" element={<TeamPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/events/mind-mesh" element={<MindMeshDetailPage />} />
      <Route path="/events/:eventId" element={<EventDetailsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
);
>>>>>>> 002751aa24ec6db3215fbc7d78943ff82c1e7ad7

export default App;
