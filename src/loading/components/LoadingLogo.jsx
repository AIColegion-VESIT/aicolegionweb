// src/loading/components/LoadingLogo.jsx
// Centered AiCoLegion wordmark for the loading screen.
// All layout/centering is done here; the parent ls-layout is also flex-centered.

import './LoadingLogo.css';

const LoadingLogo = () => (
  <div className="ll-root" id="loading-logo">
    {/* Overline with decorative flanking rules via CSS ::before/::after */}
    <p className="ll-overline">ARTIFICIAL INTELLIGENCE × DATA SCIENCE</p>

    {/* Main wordmark — "Co" is cyan-blue, rest is white */}
    <h1 className="ll-wordmark" aria-label="AiCoLegion">
      <span className="ll-wordmark-ai">Ai</span>
      <span className="ll-wordmark-co">Co</span>
      <span className="ll-wordmark-legion">Legion</span>
    </h1>

    {/* Tagline — fades in at stage 8. "INTELLIGENCE" is accented blue. */}
    <p className="ll-tagline" id="loading-tagline">
      BUILDING THE{' '}
      <span className="ll-tagline-accent">INTELLIGENCE</span>
      {' '}OF TOMORROW
    </p>
  </div>
);

export default LoadingLogo;
