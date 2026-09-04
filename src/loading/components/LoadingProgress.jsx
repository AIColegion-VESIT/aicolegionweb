// src/loading/components/LoadingProgress.jsx
// Bottom-of-screen progress indicator:
// Left anchor:  "LOADING A BRIGHTER TOMORROW" with a thin line
// Right anchor: "AI COLEGION"
// Middle line grows from 0 → 100% during the animation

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
