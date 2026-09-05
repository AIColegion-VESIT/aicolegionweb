// src/loading/components/LoadingLogo.jsx
// Centered AiCoLegion wordmark for the loading screen.
// Overline: ARTIFICIAL INTELLIGENCE × DATA SCIENCE
// Main: AiCoLegion
// Tagline: BUILDING THE INTELLIGENCE OF TOMORROW

import './LoadingLogo.css';

const LoadingLogo = () => (
  <div className="ll-root" id="loading-logo" aria-label="AiCoLegion">
    {/* Overline with flanking geometric lines */}
    <p className="ll-overline" id="ll-overline" aria-hidden="true">
      <span className="ll-overline-line" />
      <span className="ll-overline-text">ARTIFICIAL INTELLIGENCE × DATA SCIENCE</span>
      <span className="ll-overline-line" />
    </p>

    {/* Main wordmark — Space Grotesk, warm platinum-gold gradient */}
    <h1 className="ll-wordmark" id="ll-wordmark">
      AiCoLegion
    </h1>

    {/* Tagline — BUILDING THE INTELLIGENCE OF TOMORROW */}
    <p className="ll-tagline" id="loading-tagline">
      BUILDING THE{' '}
      <span className="ll-tagline-accent">INTELLIGENCE</span>
      {' '}OF TOMORROW
    </p>
  </div>
);

export default LoadingLogo;
