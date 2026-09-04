// src/loading/LoadingScreen.jsx
import { useEffect, useState } from 'react';
import './LoadingScreen.css';

/**
 * LoadingScreen component
 * Displays when the website initially opens/loads, then transitions forward to the main application.
 */
const LoadingScreen = ({ onComplete, duration = 2000 }) => {
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Initiate fade-out after duration
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, duration);

    // Complete loading state after fade animation finishes
    const completeTimer = setTimeout(() => {
      if (onComplete) {
        onComplete();
      }
    }, duration + 500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [duration, onComplete]);

  return (
    <div className={`loading-screen-container ${isFading ? 'fade-out' : ''}`}>
      <div className="loading-content">
        {/* Loading page container ready for custom work */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 600 }}>
          Loading...
        </h2>
      </div>
    </div>
  );
};

export default LoadingScreen;
