// src/landing/Logo.jsx
// AI CoLegion Complete Logo Component
// Renders full uncropped logo.png with screen blend mode for clean transparent display

import logoImg from './logo.png';

const Logo = ({ className = '', style = {}, imgStyle = {} }) => {
  return (
    <div
      className={`ai-colegion-logo ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        filter: 'drop-shadow(0 0 16px rgba(220, 201, 166, 0.35))',
        overflow: 'visible',
        ...style,
      }}
    >
      <img
        src={logoImg}
        alt="AI CoLegion Logo"
        style={{
          width: 'clamp(120px, 18vw, 165px)',
          height: 'auto',
          objectFit: 'contain',
          mixBlendMode: 'screen',
          display: 'block',
          ...imgStyle,
        }}
      />
    </div>
  );
};

export default Logo;
