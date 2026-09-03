// src/components/Logo.jsx
// Official AI CoLegion Logo component

const Logo = ({ size = 32, className = '', style = {} }) => {
  return (
    <div
      className={`logo-mark ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        flexShrink: 0,
        ...style,
      }}
    >
      <img
        src="/logo.png"
        alt="AI CoLegion Logo"
        width={size}
        height={size}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          filter: 'drop-shadow(0 0 1px rgba(255, 255, 255, 0.2))',
        }}
      />
    </div>
  );
};

export default Logo;
