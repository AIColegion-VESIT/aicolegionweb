// src/landing/ParticleWaveCanvas.jsx
// Refined Starlight Field Canvas with ~15% Prominent Glowing Accent Stars

import { useEffect, useRef } from 'react';

const ParticleWaveCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking for gentle ambient interaction
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      radius: 150,
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isReducedMotion = mediaQuery.matches;
    const handleMotionChange = (e) => {
      isReducedMotion = e.matches;
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // ── Particle Count & Distribution ──
    // Slightly increased particle count (+8%) with emphasis on small stars
    const particleCount = Math.min(Math.floor((width * height) / 5900), 165);
    
    const palette = [
      { r: 220, g: 201, b: 166 }, // Warm Champagne Beige (#DCC9A6)
      { r: 185, g: 182, b: 182 }, // Subtle Metallic Gray (#B9B6B6)
      { r: 140, g: 115, b: 75 },  // Muted Gold Accent (#8C734B)
      { r: 245, g: 245, b: 241 }, // Warm White (#F5F5F1)
      { r: 200, g: 180, b: 145 }, // Soft Champagne Gold
    ];

    // Jittered grid allocation for uniform spatial distribution
    const cols = Math.ceil(Math.sqrt(particleCount * (width / height)));
    const rows = Math.ceil(particleCount / cols);
    const cellW = width / cols;
    const cellH = height / rows;

    const particles = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (particles.length >= particleCount) break;

        const x = c * cellW + Math.random() * cellW;
        const y = r * cellH + Math.random() * cellH;

        // Refined small starlight dots (no oversized particles)
        const size = Math.random() * 0.65 + 0.65; // 0.65px - 1.3px

        const color = palette[Math.floor(Math.random() * palette.length)];

        // Smooth drift velocity
        const speed = Math.random() * 0.22 + 0.06;
        const angle = Math.random() * Math.PI * 2;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.07,
          size,
          color,
          alpha: Math.random() * 0.45 + 0.25,
          baseAlpha: Math.random() * 0.4 + 0.25,
          pulseSpeed: Math.random() * 0.018 + 0.006,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // ── 1. Soft Space Glow Overlay (Warm Beige/Gold Atmosphere) ──
      const bgGlow = ctx.createRadialGradient(
        width / 2,
        height / 2,
        60,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.75
      );
      bgGlow.addColorStop(0, 'rgba(220, 201, 166, 0.045)');
      bgGlow.addColorStop(0.5, 'rgba(140, 115, 75, 0.02)');
      bgGlow.addColorStop(1, 'rgba(15, 15, 18, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);

      // ── 2. Update & Render Particles ──
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!isReducedMotion) {
          // Drift movement
          p.x += p.vx;
          p.y += p.vy;

          // Twinkle pulsation
          p.pulsePhase += p.pulseSpeed;
          p.alpha = p.baseAlpha + Math.sin(p.pulsePhase) * 0.2;

          // Seamless edge wrapping
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Mouse deflection & glow reaction
        let drawX = p.x;
        let drawY = p.y;
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);

        let glowBoost = 1;
        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius) * 18;
          const angle = Math.atan2(dy, dx);
          drawX -= Math.cos(angle) * force;
          drawY -= Math.sin(angle) * force;
          glowBoost = 1 + (1 - dist / mouse.radius) * 0.4;
        }

        const finalSize = Math.max(0.6, p.size * glowBoost);
        const finalAlpha = Math.max(0.18, Math.min(0.95, p.alpha * glowBoost));

        // Draw star dot
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${finalAlpha})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, finalSize, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-wave-canvas"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
};

export default ParticleWaveCanvas;
