// src/loading/components/LoadingLogo.jsx
// Renders the AiCoLegion wordmark inside the loading screen.
// Stage-driven opacity is handled by the parent timeline.

import './LoadingLogo.css';

const LoadingLogo = () => (
  <div className="ll-root" id="loading-logo">
    {/* Top label */}
    <p className="ll-overline">ARTIFICIAL INTELLIGENCE × DATA SCIENCE</p>

    {/* Main wordmark */}
    <h1 className="ll-wordmark" aria-label="AiCoLegion">
      <span className="ll-wordmark-ai">Ai</span>
      <span className="ll-wordmark-co">Co</span>
      <span className="ll-wordmark-legion">Legion</span>
    </h1>

    {/* Subtitle that appears at stage 8 */}
    <p className="ll-tagline" id="loading-tagline">
      BUILDING THE INTELLIGENCE OF TOMORROW
    </p>
  </div>
);

export default LoadingLogo;
