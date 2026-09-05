import React, { useEffect, useRef } from 'react';

export default function SparkChamber({
  bgColor = '#070B14',
  emissionRate = 0.85,
  fieldStrength = 1.0,
  blur = '3px',
  opacity = 0.65,
  overlay = true,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let W = 0;
    let H = 0;

    // Tunable parameters
    let EMISSION_RATE = emissionRate;
    let FIELD_STRENGTH = fieldStrength;

    // Physics constants
    const BASE_B = 0.008;
    const DRAG = 0.999;
    const SUB_STEPS = 4;
    const MIN_ENERGY = 0.04;
    const MAX_PARTICLES = 25;
    const MAX_TRAIL_POINTS = 800;
    const MAX_GHOST_TRAILS = 150;
    const DECAY_CHANCE = 0.005;
    const DECAY_MIN_AGE = 60;
    const GHOST_FADE_DURATION = 8000;

    let particles = [];
    let ghostTrails = [];
    let flashes = [];
    let frameCount = 0;
    let running = true;
    let animId = null;
    let lastTime = 0;
    let spawnAccum = 0;

    // Offscreen canvas for vignette
    const vigCanvas = document.createElement('canvas');
    const vigCtx = vigCanvas.getContext('2d');

    function buildVignette() {
      if (!vigCtx) return;
      vigCtx.clearRect(0, 0, W, H);
      const cx = W * 0.5;
      const cy = H * 0.5;
      const maxR = Math.sqrt(cx * cx + cy * cy);
      const grad = vigCtx.createRadialGradient(cx, cy, maxR * 0.3, cx, cy, maxR);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.5, 'rgba(0,0,0,0)');
      grad.addColorStop(0.8, 'rgba(0,0,0,0.25)');
      grad.addColorStop(1, 'rgba(0,0,0,0.65)');
      vigCtx.fillStyle = grad;
      vigCtx.fillRect(0, 0, W, H);
    }

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      vigCanvas.width = W * dpr;
      vigCanvas.height = H * dpr;
      if (vigCtx) {
        vigCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildVignette();
      }
    }

    // Color helpers
    function energyColor(energy) {
      let r, g, b;
      if (energy > 0.8) {
        r = 255; g = 240; b = 210;
      } else if (energy > 0.5) {
        const t = (energy - 0.5) / 0.3;
        r = 210 + 45 * t;
        g = 165 + 75 * t;
        b = 90 + 120 * t;
      } else if (energy > 0.2) {
        const t = (energy - 0.2) / 0.3;
        r = 170 + 40 * t;
        g = 110 + 55 * t;
        b = 55 + 35 * t;
      } else {
        const t = energy / 0.2;
        r = 120 + 50 * t;
        g = 75 + 35 * t;
        b = 40 + 15 * t;
      }
      return { r, g, b };
    }

    function rgba(c, a) {
      return `rgba(${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)},${a})`;
    }

    // Particle spawning
    function spawnParticle(x, y, vx, vy, energy, charge) {
      if (particles.length >= MAX_PARTICLES) return null;

      const p = {
        x: x !== undefined ? x : 0,
        y: y !== undefined ? y : 0,
        vx: vx !== undefined ? vx : 0,
        vy: vy !== undefined ? vy : 0,
        charge: charge !== undefined ? charge : (Math.random() < 0.5 ? 1 : -1),
        mass: 0.8 + Math.random() * 0.4,
        energy: energy !== undefined ? energy : 1.0,
        alive: true,
        age: 0,
        trail: []
      };

      if (x === undefined) {
        const speed = 3 + Math.random() * 4;
        p.energy = 0.7 + Math.random() * 0.3;
        const margin = 5;
        const roll = Math.random();

        if (roll < 0.7) {
          p.x = margin;
          p.y = H * 0.05 + Math.random() * H * 0.9;
          const angle = -Math.PI / 6 + Math.random() * (Math.PI / 3);
          p.vx = Math.cos(angle) * speed;
          p.vy = Math.sin(angle) * speed;
        } else if (roll < 0.9) {
          p.x = W * 0.1 + Math.random() * W * 0.8;
          p.y = H - margin;
          const angle = -Math.PI / 2 + (-Math.PI / 6 + Math.random() * (Math.PI / 3));
          p.vx = Math.cos(angle) * speed;
          p.vy = Math.sin(angle) * speed;
        } else {
          p.x = W * 0.1 + Math.random() * W * 0.8;
          p.y = margin;
          const angle = Math.PI / 2 + (-Math.PI / 6 + Math.random() * (Math.PI / 3));
          p.vx = Math.cos(angle) * speed;
          p.vy = Math.sin(angle) * speed;
        }
      }

      p.trail.push({ x: p.x, y: p.y, energy: p.energy });
      particles.push(p);
      return p;
    }

    function createFlash(x, y, energy) {
      flashes.push({
        x,
        y,
        radius: 0,
        maxRadius: 8 + energy * 25,
        alpha: 0.6 + energy * 0.4,
        life: 1.0,
        decay: 0.06 + Math.random() * 0.04
      });
    }

    function retireTrail(p) {
      if (p.trail.length < 2) return;
      ghostTrails.push({
        points: p.trail,
        fadeStart: performance.now()
      });
      while (ghostTrails.length > MAX_GHOST_TRAILS) {
        ghostTrails.shift();
      }
    }

    function subStep(B) {
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (!p.alive) continue;

        const forceFactor = (p.charge * B) / p.mass;
        const ax = forceFactor * p.vy;
        const ay = -forceFactor * p.vx;

        p.vx += ax;
        p.vy += ay;
        p.vx *= DRAG;
        p.vy *= DRAG;

        p.x += p.vx;
        p.y += p.vy;

        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        p.energy = Math.min(1.0, speed / 6.0);

        p.trail.push({ x: p.x, y: p.y, energy: p.energy });
        if (p.trail.length > MAX_TRAIL_POINTS) {
          p.trail.shift();
        }

        p.age++;
      }
    }

    function update(dt, now) {
      if (prefersReduced) return;

      const B = BASE_B * FIELD_STRENGTH;

      spawnAccum += dt * EMISSION_RATE * 6;
      while (spawnAccum >= 1 && particles.length < MAX_PARTICLES) {
        spawnParticle();
        spawnAccum -= 1;
      }
      if (spawnAccum > 3) spawnAccum = 0;

      for (let s = 0; s < SUB_STEPS; s++) {
        subStep(B);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (!p.alive) continue;

        if (p.age > DECAY_MIN_AGE && Math.random() < DECAY_CHANCE && p.energy > 0.15) {
          const numChildren = 2 + (Math.random() < 0.4 ? 1 : 0);
          const parentSpeed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
          const parentAngle = Math.atan2(p.vy, p.vx);
          const childSpeed = parentSpeed * 0.65;

          createFlash(p.x, p.y, p.energy);

          for (let c = 0; c < numChildren; c++) {
            const spread = Math.PI * 0.3 + Math.random() * (Math.PI * 0.5);
            let sign = c === 0 ? 1 : -1;
            if (numChildren === 3 && c === 2) sign = (Math.random() < 0.5 ? 1 : -1) * 0.5;
            const childAngle = parentAngle + spread * sign;
            const cs = childSpeed * (0.7 + Math.random() * 0.6);
            const childEnergy = p.energy * 0.55 * (0.6 + Math.random() * 0.4);
            const newCharge = Math.random() < 0.5 ? 1 : -1;

            spawnParticle(
              p.x,
              p.y,
              Math.cos(childAngle) * cs,
              Math.sin(childAngle) * cs,
              childEnergy,
              newCharge
            );
          }

          p.alive = false;
          retireTrail(p);
          continue;
        }

        if (p.energy < MIN_ENERGY) {
          p.alive = false;
          retireTrail(p);
          continue;
        }

        const margin = 200;
        if (p.x < -margin || p.x > W + margin || p.y < -margin || p.y > H + margin) {
          p.alive = false;
          retireTrail(p);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        if (!particles[i].alive) {
          particles.splice(i, 1);
        }
      }

      for (let i = ghostTrails.length - 1; i >= 0; i--) {
        const elapsed = now - ghostTrails[i].fadeStart;
        if (elapsed > GHOST_FADE_DURATION) {
          ghostTrails.splice(i, 1);
        }
      }

      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.life -= f.decay;
        f.radius += (f.maxRadius - f.radius) * 0.3;
        if (f.life <= 0) {
          flashes.splice(i, 1);
        }
      }

      frameCount++;
    }

    function drawTrail(points, globalAlpha, ghostFade) {
      if (points.length < 2) return;

      const len = points.length;
      let startIdx = 0;

      if (ghostFade !== undefined && ghostFade < 1.0) {
        const visibleFraction = ghostFade;
        startIdx = Math.floor(len * (1 - visibleFraction));
        if (startIdx >= len - 1) return;
      }

      const visibleLen = len - startIdx;

      for (let i = Math.max(startIdx + 1, 1); i < len; i++) {
        const pt = points[i];
        const prevPt = points[i - 1];

        const normalizedPos = (i - startIdx) / visibleLen;
        const positionFade = Math.sqrt(normalizedPos);

        const e = pt.energy;
        const alpha = (0.35 + e * 0.65) * positionFade * globalAlpha;
        if (alpha < 0.005) continue;

        let w = Math.sqrt(e) * 4.0;
        if (w < 0.8) w = 0.8;
        w *= positionFade;
        if (w < 0.5) w = 0.5;

        const c = energyColor(e);

        ctx.beginPath();
        ctx.moveTo(prevPt.x, prevPt.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.strokeStyle = rgba(c, alpha);
        ctx.lineWidth = w;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (e > 0.4 && globalAlpha > 0.3) {
          let coreAlpha = (e - 0.4) * 1.5 * positionFade * globalAlpha;
          if (coreAlpha > 0.8) coreAlpha = 0.8;
          if (coreAlpha > 0.01) {
            ctx.beginPath();
            ctx.moveTo(prevPt.x, prevPt.y);
            ctx.lineTo(pt.x, pt.y);
            ctx.strokeStyle = `rgba(255, 245, 225, ${coreAlpha})`;
            ctx.lineWidth = w * 0.3;
            ctx.stroke();
          }
        }
      }
    }

    function drawGrain() {
      const grainCount = Math.floor(W * H * 0.0002);
      ctx.fillStyle = 'rgba(200, 180, 160, 0.03)';
      for (let i = 0; i < grainCount; i++) {
        const gx = Math.random() * W;
        const gy = Math.random() * H;
        ctx.fillRect(gx, gy, 1, 1);
      }
    }

    function render(now) {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, W, H);

      for (let gi = 0; gi < ghostTrails.length; gi++) {
        const ghost = ghostTrails[gi];
        const elapsed = now - ghost.fadeStart;
        const ghostFade = Math.max(0, 1 - elapsed / GHOST_FADE_DURATION);
        if (ghostFade > 0.005) {
          drawTrail(ghost.points, ghostFade, ghostFade);
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        drawTrail(p.trail, 1.0);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const e = p.energy;
        const headR = 3 + e * 6;
        const headAlpha = 0.5 + e * 0.5;
        const headGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, headR);

        if (e > 0.7) {
          headGrad.addColorStop(0, `rgba(255, 245, 220, ${headAlpha})`);
          headGrad.addColorStop(0.3, `rgba(255, 210, 160, ${headAlpha * 0.7})`);
        } else {
          headGrad.addColorStop(0, `rgba(240, 200, 150, ${headAlpha})`);
          headGrad.addColorStop(0.3, `rgba(210, 165, 120, ${headAlpha * 0.5})`);
        }
        headGrad.addColorStop(1, 'rgba(200, 149, 108, 0)');

        ctx.fillStyle = headGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, headR, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < flashes.length; i++) {
        const f = flashes[i];
        const flashAlpha = f.life * f.alpha;
        const fGrad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
        fGrad.addColorStop(0, `rgba(255, 240, 220, ${flashAlpha * 0.9})`);
        fGrad.addColorStop(0.2, `rgba(255, 200, 140, ${flashAlpha * 0.5})`);
        fGrad.addColorStop(0.5, `rgba(200, 149, 108, ${flashAlpha * 0.2})`);
        fGrad.addColorStop(1, 'rgba(200, 149, 108, 0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (vigCtx) {
        ctx.drawImage(vigCanvas, 0, 0, W, H);
      }

      drawGrain();
    }

    function loop(now) {
      if (!running) return;
      animId = requestAnimationFrame(loop);

      let dt = 0;
      if (lastTime > 0) {
        dt = (now - lastTime) * 0.001;
        if (dt > 0.1) dt = 0.1;
      }
      lastTime = now;

      if (dt > 0) {
        update(dt, now);
        render(now);
      }
    }

    // Interaction handler (supports window clicks/taps)
    function handlePointer(clientX, clientY) {
      const speed = 3 + Math.random() * 4;
      const angle = Math.random() * Math.PI * 2;
      spawnParticle(
        clientX,
        clientY,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        0.9,
        Math.random() < 0.5 ? 1 : -1
      );
      createFlash(clientX, clientY, 0.8);
    }

    const onPointerDown = (e) => {
      handlePointer(e.clientX, e.clientY);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', onPointerDown);

    const onVisibilityChange = () => {
      running = !document.hidden;
      if (running) {
        lastTime = 0;
        animId = requestAnimationFrame(loop);
      } else if (animId) {
        cancelAnimationFrame(animId);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Initial setup
    resize();
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, W, H);

    for (let s = 0; s < 5; s++) {
      spawnParticle();
    }

    animId = requestAnimationFrame(loop);

    return () => {
      running = false;
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [bgColor, emissionRate, fieldStrength]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: '-2%',
          left: '-2%',
          width: '104vw',
          height: '104vh',
          filter: `blur(${blur})`,
          opacity: opacity,
          display: 'block',
          transform: 'translateZ(0)',
        }}
      />
      {overlay && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, rgba(7, 11, 20, 0.4) 0%, rgba(7, 11, 20, 0.75) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
