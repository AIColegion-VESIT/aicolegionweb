// src/pages/EventsPage.jsx
// Dedicated Events Page at /events

import Navbar from '../components/Navbar';
import EventsTimeline from '../components/EventsTimeline';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const EventsPage = () => {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
        <EventsTimeline />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default EventsPage;

