// src/pages/ContactPage.jsx
// Dedicated Contact Page at /contact

import { useState } from 'react';
import Navbar from '../landing/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { siteConfig } from '../data/siteConfig';
import {
  Mail, MapPin, MessageCircle, Globe, Link2, AtSign,
  Send, CheckCircle, HelpCircle, ChevronDown, Sparkles
} from 'lucide-react';

const faqs = [
  {
    question: 'How can I become a member of AI CoLegion?',
    answer: 'Recruitment drives are held at the start of each academic semester for technical, marketing, design, operations, and logistics roles. Anyone passionate about AI can also participate in all our workshops and hackathons open to all students.',
  },
  {
    question: 'Are events and workshops free to attend?',
    answer: 'Most of our workshops, bootcamps, and webinars are completely free of charge for students. Flagship hackathons like Mind Mesh may have minimal team registration fees with massive prize pools.',
  },
  {
    question: 'Who can participate in AI CoLegion events?',
    answer: 'Our events are open to undergraduate and postgraduate students from VESIT across all branches and years, as well as external students for inter-college hackathons.',
  },
  {
    question: 'How can I collaborate or partner with AI CoLegion?',
    answer: 'We welcome partnerships with tech companies, startups, and university clubs. Reach out to us via email at aicolegion@vesit.ves.ac.in with your proposal or sponsorship pitch.',
  },
];

const ContactPage = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    // Reset after showing confirmation
    setTimeout(() => {
      setFormData({ name: '', email: '', department: '', subject: '', message: '' });
    }, 1000);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#07050d', color: '#ffffff', overflowX: 'hidden' }}>
      {/* Top Floating Navbar */}
      <header style={{ position: 'sticky', top: '12px', zIndex: 100 }}>
        <Navbar />
      </header>

      <main style={{ paddingBottom: '80px' }}>
        {/* Page Hero Header */}
        <section
          style={{
            position: 'relative',
            padding: '60px 20px 40px',
            textAlign: 'center',
            background: 'radial-gradient(circle at 50% 20%, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
          }}
        >
          <div style={{ maxWidth: '780px', margin: '0 auto' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: '9999px',
                background: 'rgba(168, 85, 247, 0.12)',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                color: '#c084fc',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              <Sparkles size={14} /> Get in Touch
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                background: 'linear-gradient(135deg, #ffffff 0%, #d8b4fe 50%, #38bdf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '16px',
              }}
            >
              Let&apos;s Connect &amp; Collaborate
            </h1>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
                color: '#94a3b8',
                lineHeight: 1.6,
                maxWidth: '600px',
                margin: '0 auto',
              }}
            >
              Have a question about upcoming hackathons, want to join the council, or propose a workshop? We&apos;d love to hear from you.
            </p>
          </div>
        </section>

        {/* Quick Contact Cards Grid */}
        <section style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px 60px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '20px',
            }}
          >
            {/* Card 1: Email */}
            <div
              style={{
                background: 'rgba(15, 10, 25, 0.65)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                backdropFilter: 'blur(16px)',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform 0.25s ease, border-color 0.25s ease',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(168, 85, 247, 0.15)',
                  border: '1px solid rgba(168, 85, 247, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#c084fc',
                }}
              >
                <Mail size={22} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Email Us</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: 0, lineHeight: 1.5 }}>
                Direct queries, sponsorships, and council affairs.
              </p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                style={{
                  fontSize: '0.85rem',
                  color: '#38bdf8',
                  textDecoration: 'none',
                  wordBreak: 'break-all',
                  marginTop: 'auto',
                  fontWeight: 600,
                }}
              >
                {siteConfig.contact.email}
              </a>
            </div>

            {/* Card 2: Campus Location */}
            <div
              style={{
                background: 'rgba(15, 10, 25, 0.65)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                backdropFilter: 'blur(16px)',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(56, 189, 248, 0.15)',
                  border: '1px solid rgba(56, 189, 248, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#38bdf8',
                }}
              >
                <MapPin size={22} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Campus</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: 0, lineHeight: 1.5 }}>
                VESIT, Hashu Advani Memorial Complex, Collector&apos;s Colony, Chembur, Mumbai 400074
              </p>
              <span style={{ fontSize: '0.8rem', color: '#a855f7', marginTop: 'auto', fontWeight: 600 }}>
                Dept. of AI &amp; Data Science
              </span>
            </div>

            {/* Card 3: Community */}
            <div
              style={{
                background: 'rgba(15, 10, 25, 0.65)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                backdropFilter: 'blur(16px)',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(34, 197, 94, 0.15)',
                  border: '1px solid rgba(34, 197, 94, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#4ade80',
                }}
              >
                <MessageCircle size={22} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Community</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: 0, lineHeight: 1.5 }}>
                Join our student WhatsApp channels and active developer communities.
              </p>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '0.85rem',
                  color: '#4ade80',
                  textDecoration: 'none',
                  marginTop: 'auto',
                  fontWeight: 600,
                }}
              >
                Join Community →
              </a>
            </div>

            {/* Card 4: Socials */}
            <div
              style={{
                background: 'rgba(15, 10, 25, 0.65)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                backdropFilter: 'blur(16px)',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(236, 72, 153, 0.15)',
                  border: '1px solid rgba(236, 72, 153, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#f472b6',
                }}
              >
                <AtSign size={22} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Follow Us</h3>
              <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  style={{
                    color: '#94a3b8',
                    padding: '8px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    transition: 'all 0.2s',
                  }}
                >
                  <Link2 size={18} />
                </a>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  style={{
                    color: '#94a3b8',
                    padding: '8px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    transition: 'all 0.2s',
                  }}
                >
                  <Globe size={18} />
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  style={{
                    color: '#94a3b8',
                    padding: '8px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    transition: 'all 0.2s',
                  }}
                >
                  <AtSign size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Form + FAQs Section */}
        <section style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px 80px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
              alignItems: 'start',
            }}
          >
            {/* Left: Interactive Form */}
            <div
              style={{
                background: 'rgba(15, 10, 25, 0.75)',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: 'clamp(24px, 4vw, 36px)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
              }}
            >
              <h2
                style={{
                  fontSize: '1.6rem',
                  fontWeight: 700,
                  marginBottom: '8px',
                  color: '#ffffff',
                }}
              >
                Send Us a Message
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '24px' }}>
                Fill out the form below and council members will respond within 24–48 hours.
              </p>

              {formSubmitted ? (
                <div
                  style={{
                    background: 'rgba(34, 197, 94, 0.1)',
                    border: '1px solid rgba(34, 197, 94, 0.3)',
                    borderRadius: '12px',
                    padding: '24px',
                    textAlign: 'center',
                    color: '#4ade80',
                  }}
                >
                  <CheckCircle size={40} style={{ margin: '0 auto 12px' }} />
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>Message Received!</h3>
                  <p style={{ fontSize: '0.875rem', color: '#cbd5e1', margin: 0 }}>
                    Thank you for reaching out to AI CoLegion. We will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="landing-btn landing-btn-primary-gradient"
                    style={{ marginTop: '16px', padding: '8px 20px', fontSize: '0.75rem' }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#c084fc', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        style={{
                          width: '100%',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(168, 85, 247, 0.25)',
                          borderRadius: '10px',
                          padding: '12px 14px',
                          color: '#ffffff',
                          fontSize: '0.9rem',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#c084fc', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@ves.ac.in"
                        style={{
                          width: '100%',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(168, 85, 247, 0.25)',
                          borderRadius: '10px',
                          padding: '12px 14px',
                          color: '#ffffff',
                          fontSize: '0.9rem',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#c084fc', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Branch / Year
                      </label>
                      <input
                        type="text"
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        placeholder="e.g. AIDS / 3rd Year"
                        style={{
                          width: '100%',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(168, 85, 247, 0.25)',
                          borderRadius: '10px',
                          padding: '12px 14px',
                          color: '#ffffff',
                          fontSize: '0.9rem',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#c084fc', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Event query, Join council..."
                        style={{
                          width: '100%',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(168, 85, 247, 0.25)',
                          borderRadius: '10px',
                          padding: '12px 14px',
                          color: '#ffffff',
                          fontSize: '0.9rem',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#c084fc', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message or inquiry here..."
                      style={{
                        width: '100%',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(168, 85, 247, 0.25)',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        color: '#ffffff',
                        fontSize: '0.9rem',
                        outline: 'none',
                        resize: 'vertical',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="landing-btn landing-btn-primary-gradient"
                    style={{
                      width: '100%',
                      padding: '14px',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      marginTop: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                    }}
                  >
                    <Send size={16} /> SEND MESSAGE
                  </button>
                </form>
              )}
            </div>

            {/* Right: FAQs */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  background: 'rgba(56, 189, 248, 0.12)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  color: '#38bdf8',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}
              >
                <HelpCircle size={13} /> FAQ
              </div>

              <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '20px', color: '#ffffff' }}>
                Frequently Asked Questions
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={faq.question}
                      style={{
                        background: 'rgba(15, 10, 25, 0.5)',
                        border: isOpen ? '1px solid rgba(168, 85, 247, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <button
                        onClick={() => toggleFaq(index)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '16px 20px',
                          background: 'transparent',
                          border: 'none',
                          color: '#ffffff',
                          fontSize: '0.95rem',
                          fontWeight: 600,
                          textAlign: 'left',
                          cursor: 'pointer',
                          gap: '12px',
                        }}
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={18}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s ease',
                            flexShrink: 0,
                            color: '#c084fc',
                          }}
                        />
                      </button>
                      {isOpen && (
                        <div
                          style={{
                            padding: '0 20px 16px',
                            color: '#94a3b8',
                            fontSize: '0.875rem',
                            lineHeight: 1.6,
                            borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                            paddingTop: '12px',
                          }}
                        >
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default ContactPage;
