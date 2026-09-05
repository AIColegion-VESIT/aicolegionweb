// src/loading/components/FlowField.jsx
// Flow Field with Simplex Noise and interactive particle trails

import { useEffect, useRef } from 'react';
import './FlowField.css';

// ─────────────────────────────────────────────
// Simplex Noise implementation (Stefan Gustavson)
// ─────────────────────────────────────────────
class SimplexNoise {
  constructor(seed = 42) {
    this.F2 = 0.5 * (Math.sqrt(3) - 1);
    this.G2 = (3 - Math.sqrt(3)) / 6;
    this.F3 = 1 / 3;
    this.G3 = 1 / 6;

    this.grad3 = [
      [1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0],
      [1, 0, 1], [-1, 0, 1], [1, 0, -1], [-1, 0, -1],
      [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1]
    ];

    this.perm = new Uint8Array(512);
    this.permMod12 = new Uint8Array(512);
    const p = new Uint8Array(256);

    let s = seed;
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      s = (s * 16807 + 0) % 2147483647;
      const j = s % (i + 1);
      const tmp = p[i];
      p[i] = p[j];
      p[j] = tmp;
    }
    for (let i = 0; i < 512; i++) {
      this.perm[i] = p[i & 255];
      this.permMod12[i] = this.perm[i] % 12;
    }
  }

  noise3D(xin, yin, zin) {
    const { F3, G3, grad3, perm, permMod12 } = this;
    const s = (xin + yin + zin) * F3;
    const i = Math.floor(xin + s);
    const j = Math.floor(yin + s);
    const k = Math.floor(zin + s);
    const t = (i + j + k) * G3;
    const X0 = i - t, Y0 = j - t, Z0 = k - t;
    const x0 = xin - X0, y0 = yin - Y0, z0 = zin - Z0;

    let i1, j1, k1, i2, j2, k2;
    if (x0 >= y0) {
      if (y0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
      else if (x0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1; }
      else { i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1; }
    } else {
      if (y0 < z0) { i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1; }
      else if (x0 < z0) { i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1; }
      else { i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
    }

    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;
    const x2 = x0 - i2 + 2 * G3, y2 = y0 - j2 + 2 * G3, z2 = z0 - k2 + 2 * G3;
    const x3 = x0 - 1 + 3 * G3, y3 = y0 - 1 + 3 * G3, z3 = z0 - 1 + 3 * G3;
    const ii = i & 255, jj = j & 255, kk = k & 255;

    let n0 = 0, n1 = 0, n2 = 0, n3 = 0;

    let t0 = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
    if (t0 > 0) {
      t0 *= t0;
      const gi = permMod12[ii + perm[jj + perm[kk]]];
      n0 = t0 * t0 * (grad3[gi][0] * x0 + grad3[gi][1] * y0 + grad3[gi][2] * z0);
    }

    let t1 = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
    if (t1 > 0) {
      t1 *= t1;
      const gi = permMod12[ii + i1 + perm[jj + j1 + perm[kk + k1]]];
      n1 = t1 * t1 * (grad3[gi][0] * x1 + grad3[gi][1] * y1 + grad3[gi][2] * z1);
    }

    let t2 = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
    if (t2 > 0) {
      t2 *= t2;
      const gi = permMod12[ii + i2 + perm[jj + j2 + perm[kk + k2]]];
      n2 = t2 * t2 * (grad3[gi][0] * x2 + grad3[gi][1] * y2 + grad3[gi][2] * z2);
    }

    let t3 = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
    if (t3 > 0) {
      t3 *= t3;
      const gi = permMod12[ii + 1 + perm[jj + 1 + perm[kk + 1]]];
      n3 = t3 * t3 * (grad3[gi][0] * x3 + grad3[gi][1] * y3 + grad3[gi][2] * z3);
    }

    return 32 * (n0 + n1 + n2 + n3);
  }
}

// ─────────────────────────────────────────────
// Flow Field Canvas Component
// ─────────────────────────────────────────────
const FlowField = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const noise = new SimplexNoise(42);
    let animId = null;

    let W = window.innerWidth;
    let H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, W, H);
    }

    resize();
    window.addEventListener('resize', resize);

    // Mouse tracking
    const mouse = { x: -9999, y: -9999, active: false };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.active = true;
      }
    };

    const handleTouchEnd = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    // Warm tones: amber, gold, coral
    const palette = [
      { r: 200, g: 149, b: 108 }, // amber  #c8956c
      { r: 212, g: 165, b: 116 }, // gold   #d4a574
      { r: 224, g: 120, b: 80  }, // coral  #e07850
      { r: 190, g: 130, b: 90  }, // dark amber
      { r: 230, g: 180, b: 140 }, // light gold
      { r: 210, g: 100, b: 70  }, // deep coral
      { r: 180, g: 160, b: 120 }, // muted gold
    ];

    function lerpColor(a, b, t) {
      return {
        r: a.r + (b.r - a.r) * t,
        g: a.g + (b.g - a.g) * t,
        b: a.b + (b.b - a.b) * t,
      };
    }

    function getColor(noiseVal) {
      const t = Math.max(0, Math.min(1, (noiseVal + 1) * 0.5));
      const idx = t * (palette.length - 1);
      const i = Math.floor(idx);
      const f = idx - i;
      const a = palette[Math.min(i, palette.length - 1)];
      const b = palette[Math.min(i + 1, palette.length - 1)];
      return lerpColor(a, b, f);
    }

    // Dynamic particle count based on screen size
    const isMobile = W < 768;
    const PARTICLE_COUNT = isMobile ? 1400 : 2500;
    const NOISE_SCALE = 0.0025;
    const SPEED = 1.2;
    const MOUSE_RADIUS = 160;
    const MOUSE_FORCE = 2.5;

    const particles = [];

    function createParticle() {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        speed: 0.4 + Math.random() * 1.0,
        alpha: 0.15 + Math.random() * 0.55,
        size: 0.5 + Math.random() * 1.5,
      };
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(createParticle());
    }

    let time = 0;

    // Initial fill
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, W, H);

    function draw() {
      // Fade previous frame with dark overlay — creates trailing effect
      ctx.fillStyle = 'rgba(10, 10, 10, 0.035)';
      ctx.fillRect(0, 0, W, H);

      time += 0.0008;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];

        const nx = p.x * NOISE_SCALE;
        const ny = p.y * NOISE_SCALE;
        const angle = noise.noise3D(nx, ny, time) * Math.PI * 2;

        const colorNoise = noise.noise3D(nx * 1.5 + 100, ny * 1.5 + 100, time * 0.5);

        let vx = Math.cos(angle) * p.speed * SPEED;
        let vy = Math.sin(angle) * p.speed * SPEED;

        // Mouse interaction — gentle push away
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_RADIUS && dist > 0) {
            const force = (1 - dist / MOUSE_RADIUS) * MOUSE_FORCE;
            vx += (dx / dist) * force;
            vy += (dy / dist) * force;
          }
        }

        const px = p.x;
        const py = p.y;

        p.x += vx;
        p.y += vy;

        const color = getColor(colorNoise);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = `rgba(${Math.round(color.r)}, ${Math.round(color.g)}, ${Math.round(color.b)}, ${p.alpha})`;
        ctx.lineWidth = p.size;
        ctx.stroke();

        // Respawn if offscreen
        if (p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) {
          p.x = Math.random() * W;
          p.y = Math.random() * H;
        }
      }

      animId = requestAnimationFrame(draw);
    }

    animId = requestAnimationFrame(draw);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <div className="ff-container" aria-hidden="true">
      <canvas ref={canvasRef} className="ff-canvas" />
      <div className="ff-ambient-glow" />
      <div className="ff-vignette" />
    </div>
  );
};

export default FlowField;
