// src/components/AboutSection.jsx
// About AI CoLegion with mission text and animated stat counters

import { useRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import StatCounter from './StatCounter';
import { siteConfig } from '../data/siteConfig';

const AboutSection = () => {
  const headingRef = useScrollAnimation({ y: 24, duration: 0.7 });
  const textRef = useScrollAnimation({ stagger: true, staggerAmount: 0.12, delay: 0.1 });
  const statsRef = useScrollAnimation({ stagger: true, staggerAmount: 0.1, delay: 0.2 });

  return (
    <section id="about" className="section-pad" style={{ background: 'var(--bg-primary)' }} aria-label="About AI CoLegion">
      <div className="container-site">
        {/* Header */}
        <div ref={headingRef} style={{ marginBottom: '64px', maxWidth: '640px' }}>
          <span className="eyebrow">Who We Are</span>
          <h2 className="section-heading">About AI CoLegion</h2>
          <p className="section-subheading">
            A community of builders, learners, and thinkers at VESIT, Mumbai.
          </p>
        </div>

        {/* Content: Text + Stats side by side on desktop */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '64px',
            alignItems: 'start',
          }}
        >
          {/* Mission Text */}
          <div ref={textRef}>
            {siteConfig.aboutText.map((para, i) => (
              <p
                key={i}
                style={{
                  fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.75,
                  marginBottom: i < siteConfig.aboutText.length - 1 ? '20px' : 0,
                }}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Stats Grid */}
          <div
            ref={statsRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '16px',
            }}
          >
            {siteConfig.stats.map((stat, i) => (
              <StatCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                delay={i * 0.15}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
