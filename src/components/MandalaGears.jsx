import { useEffect, useRef } from 'react';
import { gsap } from '../utils/gsapConfig';
import mandalaSvg from '../assets/ai-collegion-vector.svg?raw';

const SVG_CENTER = { x: 688, y: 384 };
const TITLE_SAFE_ZONE = { x: 390, y: 300, width: 600, height: 220 };

const intersectsTitle = (box) => (
  box.x < TITLE_SAFE_ZONE.x + TITLE_SAFE_ZONE.width
  && box.x + box.width > TITLE_SAFE_ZONE.x
  && box.y < TITLE_SAFE_ZONE.y + TITLE_SAFE_ZONE.height
  && box.y + box.height > TITLE_SAFE_ZONE.y
);

/** Uses the supplied SVG directly; only its native outer and middle paths move. */
export default function MandalaGears() {
  const rootRef = useRef(null);
  const vectorRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const host = vectorRef.current;
    const svg = host?.querySelector('svg');
    if (!root || !svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const mobile = window.matchMedia('(max-width: 767px)').matches;
    const namespace = 'http://www.w3.org/2000/svg';
    const outerRing = document.createElementNS(namespace, 'g');
    const middleRing = document.createElementNS(namespace, 'g');
    outerRing.setAttribute('data-motion-ring', 'outer');
    middleRing.setAttribute('data-motion-ring', 'middle');
    svg.append(outerRing, middleRing);

    // The source artwork is flattened. Promote only small paths in annular
    // bands, never the central title plate, into independently rotating groups.
    Array.from(svg.querySelectorAll('path')).forEach((path) => {
      const box = path.getBBox();
      if (intersectsTitle(box) || box.width > 180 || box.height > 180) return;
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      const distance = Math.hypot(x - SVG_CENTER.x, y - SVG_CENTER.y);
      const parent = path.parentElement;
      const fill = path.getAttribute('fill') || parent?.getAttribute('fill');
      const fillRule = path.getAttribute('fill-rule') || parent?.getAttribute('fill-rule');
      const target = distance > 270 && distance < 375 ? outerRing : distance > 165 && distance < 270 ? middleRing : null;
      if (!target) return;
      if (fill) path.setAttribute('fill', fill);
      if (fillRule) path.setAttribute('fill-rule', fillRule);
      target.append(path);
    });

    const animations = [];
    if (!mobile) {
      animations.push(gsap.to(outerRing, {
        rotation: -360, svgOrigin: `${SVG_CENTER.x} ${SVG_CENTER.y}`,
        duration: 180, repeat: -1, ease: 'none',
      }));
    }
    animations.push(gsap.to(middleRing, {
      rotation: 360, svgOrigin: `${SVG_CENTER.x} ${SVG_CENTER.y}`,
      duration: mobile ? 180 : 90, repeat: -1, ease: 'none',
    }));

    let resetCalls = [];
    const boostRotation = () => {
      resetCalls.forEach((call) => call.kill());
      resetCalls = animations.map((animation) => {
        gsap.to(animation, { timeScale: 1.5, duration: 0.25, overwrite: true });
        return gsap.delayedCall(2, () => gsap.to(animation, { timeScale: 1, duration: 0.8, overwrite: true }));
      });
    };
    root.addEventListener('pointerenter', boostRotation);

    return () => {
      root.removeEventListener('pointerenter', boostRotation);
      resetCalls.forEach((call) => call.kill());
      animations.forEach((animation) => animation.kill());
    };
  }, []);

  return (
    <section ref={rootRef} className="mandala-gears" aria-label="AI CoLegion animated mandala">
      <header className="mandala-gears-bar">
        <span>Circuit Folk Iconography • Architecture</span>
        <span>VESIT AI Council</span>
      </header>
      <div className="mandala-gears-stage">
        <div ref={vectorRef} className="mandala-vector" dangerouslySetInnerHTML={{ __html: mandalaSvg }} />
        {/* Deliberately redrawn as a separate static SVG field, above all moving paths. */}
        <svg className="mandala-title-plate" viewBox="0 0 1376 768" preserveAspectRatio="xMidYMid meet" role="img" aria-label="AI CoLegion — Intelligence and Community">
          <rect x="370" y="330" width="636" height="142" rx="18" fill="#12062d" stroke="#a77450" strokeWidth="2" />
          <text x="688" y="418" textAnchor="middle" className="mandala-title-name">AI CoLegion</text>
          <text x="688" y="451" textAnchor="middle" className="mandala-title-subtitle">INTELLIGENCE &amp; COMMUNITY</text>
        </svg>
        <i className="mandala-corner mandala-corner-tl" aria-hidden="true">+</i>
        <i className="mandala-corner mandala-corner-tr" aria-hidden="true">+</i>
        <i className="mandala-corner mandala-corner-bl" aria-hidden="true">+</i>
        <i className="mandala-corner mandala-corner-br" aria-hidden="true">+</i>
      </div>
    </section>
  );
}
