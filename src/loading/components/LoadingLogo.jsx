// src/loading/components/LoadingLogo.jsx
// Centered AiCoLegion wordmark for the loading screen.
// Each sub-element has an ID so the GSAP timeline in LoadingScreen.jsx
// can reveal them independently at different times.

import './LoadingLogo.css';

const LoadingLogo = () => (
  <div className="ll-root" id="loading-logo" aria-label="AiCoLegion">
    {/* Overline — appears after the wordmark */}
    <p className="ll-overline" id="ll-overline" aria-hidden="true">
      ARTIFICIAL INTELLIGENCE × DATA SCIENCE
    </p>

    {/* Main wordmark — Space Grotesk, gradient colour treatment */}
    <h1 className="ll-wordmark" id="ll-wordmark">
      AiCoLegion
    </h1>

    {/* Tagline — appears last, "INTELLIGENCE" is subtly accented */}
    <p className="ll-tagline" id="loading-tagline">
      BUILDING THE{' '}
      <span className="ll-tagline-accent">INTELLIGENCE</span>
      {' '}OF TOMORROW
    </p>
  </div>
);

export default LoadingLogo;
