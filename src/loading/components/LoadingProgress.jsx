// src/loading/components/LoadingProgress.jsx
// Bottom-of-screen progress indicator with exact text:
// Left: "LOADING A BRIGHTER TOMORROW"
// Center: Animated Progress line
// Right: "AI COLEGION"

import './LoadingProgress.css';

const LoadingProgress = () => (
  <div className="lp-root" id="loading-progress-bar" aria-hidden="true">
    <span className="lp-label lp-label--left">LOADING A BRIGHTER TOMORROW</span>

    <div className="lp-track">
      <div className="lp-fill" id="lp-fill" />
    </div>

    <span className="lp-label lp-label--right">AI COLEGION</span>
  </div>
);

export default LoadingProgress;
