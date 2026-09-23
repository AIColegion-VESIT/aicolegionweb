// src/council/CouncilPage.jsx
// AICoLegion Council Page — editorial left-aligned layout inspired by reference.
// Scope: ALL changes confined to src/council/. No external files modified.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useCallback, useEffect, useMemo } from 'react';
import { Image, Users } from 'lucide-react';

import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import StudentGrid from './components/StudentGrid';
import CouncilParticleCanvas from './components/CouncilParticleCanvas';
import {
  councilData,
  YEARS,
  ACADEMIC_COUNCILS,
  TEAM_FILTERS,
} from './data/councilData';
import './CouncilPage.css';

// ─────────────────────────────────────────────────────────────────────────────
// Sub-component: Group photo for the selected year
// ─────────────────────────────────────────────────────────────────────────────
const CouncilGroupPhoto = ({ year, data, activeYear, YEARS, handleYearChange }) => {
  const { councilName, groupPhoto, groupPhotoAlt } = data;
  return (
    <section className="cp-photo-section" aria-label={`${year} council group photograph`}>
      <div className="cp-container">
        {/* Centered year selector pills near group photo */}
        <div className="cp-year-bar-centered">
          <div
            className="cp-year-rail"
            role="tablist"
            aria-label="Select council year"
          >
            {YEARS.map((y) => (
              <button
                key={y}
                role="tab"
                aria-selected={activeYear === y}
                aria-controls="cp-council-content"
                id={`year-tab-${y.replace('-', '_')}`}
                className="cp-year-btn"
                onClick={() => handleYearChange(y)}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        <div className="cp-photo-header">
          <span className="cp-photo-year-label">{year}</span>
          <h2 className="cp-photo-council-name">{councilName}</h2>
        </div>
        <div className={`cp-photo-frame ${['2026-27', '2024-25'].includes(year) ? 'cp-crop-top' : ''}`}>
          {groupPhoto ? (
            <img
              src={groupPhoto}
              alt={groupPhotoAlt || `${year} AICoLegion Council`}
              className="cp-photo-img"
              loading="lazy"
            />
          ) : (
            <div className="cp-photo-placeholder" aria-label="Awaiting group photograph">
              <div className="cp-photo-placeholder-icon">
                <Image size={18} aria-hidden="true" />
              </div>
              <p className="cp-photo-placeholder-text">Group photograph — {year}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Main CouncilPage
// ─────────────────────────────────────────────────────────────────────────────
const CouncilPage = () => {
  const [activeYear,    setActiveYear]    = useState(YEARS[0]);  // default: 2026-27
  const [activeCouncil, setActiveCouncil] = useState('faculty');  // faculty | be | te | se
  const [activeTeam,    setActiveTeam]    = useState('ALL');

  const yearData = councilData[activeYear];
  const members  = yearData?.[activeCouncil] ?? [];

  // Filter out CORE TEAM for SE Council
  const visibleTeamFilters = useMemo(() => {
    if (activeCouncil === 'se') {
      return TEAM_FILTERS.filter((f) => f.key !== 'CORE TEAM');
    }
    return TEAM_FILTERS;
  }, [activeCouncil]);

  // Year change → reset council + team
  const handleYearChange = useCallback((year) => {
    setActiveYear(year);
    setActiveCouncil('faculty');
    setActiveTeam('ALL');
  }, []);

  // Council change → reset team filter
  const handleCouncilChange = useCallback((council) => {
    setActiveCouncil(council);
    setActiveTeam('ALL');
  }, []);

  const handleTeamChange = useCallback((team) => {
    setActiveTeam(team);
  }, []);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="council-page">
      <CouncilParticleCanvas />
      <main style={{ paddingTop: '80px' }} aria-label="Council page">

        {/* ══════════════════════════════════════════════════════════════════
            HERO — left-aligned editorial heading
           ══════════════════════════════════════════════════════════════════ */}
        <section className="cp-hero" aria-labelledby="cp-main-heading">
          <div className="cp-container">
            <div className="cp-hero-inner">

              {/* Eyebrow */}
              <span className="cp-eyebrow">Our Council</span>

              {/* Main heading */}
              <h1 id="cp-main-heading" className="cp-hero-heading">
                The Minds behind
                <span className="cp-accent-line">AICoLegion.</span>
              </h1>

              {/* Subtitle */}
              <p className="cp-hero-subtitle">
                A passionate team of students and leaders building, organizing and driving impact
              </p>

            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            GROUP PHOTO + COUNCIL NAME + CENTERED YEARS
           ══════════════════════════════════════════════════════════════════ */}
        <CouncilGroupPhoto
          year={activeYear}
          data={yearData}
          activeYear={activeYear}
          YEARS={YEARS}
          handleYearChange={handleYearChange}
        />

        {/* ══════════════════════════════════════════════════════════════════
            CONTROLS ROW & MEMBER CARDS — Only for 2026-27 council
           ══════════════════════════════════════════════════════════════════ */}
        {activeYear === '2026-27' && (
          <div id="cp-council-content" className="cp-container">
            <div className="cp-rule" aria-hidden="true" />

            <div className="cp-controls-row">
              {/* Faculty / BE / TE / SE */}
              <div className="cp-controls-left">
                <span className="cp-controls-label">Academic Council</span>
                <div
                  className="cp-academic-rail"
                  role="tablist"
                  aria-label="Academic council selection"
                >
                  {ACADEMIC_COUNCILS.map(({ key, label }) => (
                    <button
                      key={key}
                      role="tab"
                      aria-selected={activeCouncil === key}
                      className="cp-academic-btn"
                      onClick={() => handleCouncilChange(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Team filter pills (hidden for BE & Faculty) */}
              {activeCouncil !== 'be' && activeCouncil !== 'faculty' && (
                <div className="cp-filter-group">
                  <span className="cp-controls-label" style={{ textAlign: 'right' }}>Team</span>
                  <div className="cp-filter-rail" role="group" aria-label="Team filter">
                    {visibleTeamFilters.map(({ key, label }) => (
                      <button
                        key={key}
                        aria-pressed={activeTeam === key}
                        className="cp-filter-btn"
                        onClick={() => handleTeamChange(key)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ════════════════════════════════════════════════════════════════
                MEMBER CARDS
               ════════════════════════════════════════════════════════════════ */}
            <section
              aria-label={`${activeYear} ${activeCouncil.toUpperCase()} council members`}
              aria-live="polite"
            >
              <StudentGrid
                key={`${activeYear}-${activeCouncil}-${activeTeam}`}
                members={members}
                activeTeam={activeTeam}
                hideCategories={activeCouncil === 'be' || activeCouncil === 'faculty'}
                isTeCouncil={activeCouncil === 'te'}
                isFacultyCouncil={activeCouncil === 'faculty'}
              />
            </section>
          </div>
        )}

      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default CouncilPage;
