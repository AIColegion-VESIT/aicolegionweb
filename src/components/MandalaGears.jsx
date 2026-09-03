import { useEffect, useRef } from 'react';
import { gsap } from '../utils/gsapConfig';
import mandalaImage from '../assets/ai-colegion-mandala.png';

const RING_MARKS = Array.from({ length: 12 }, (_, index) => index * 30);
const OUTER_MOTIFS = Array.from({ length: 8 }, (_, index) => index * 45);

function OuterMotif({ angle, index }) {
  const type = index % 4;
  return (
    <g transform={`rotate(${angle} 800 450) translate(800 84)`}>
      {type === 0 && <><path d="M0 36C-36 18-30-17 0 1C30-17 36 18 0 36ZM0 1V-28M-25 19L0 1L25 19" /><circle cx="0" cy="-32" r="5" /></>}
      {type === 1 && <><path d="M-27 25C-39-7-17-35 11-21C35-9 27 22 1 31C-10 35-21 31-27 25ZM-8 5C7-9 18-11 30-6M-9 7L-25-9" /><circle cx="-3" cy="-6" r="4" /></>}
      {type === 2 && <><path d="M-32 14H23L34 0M-23 14V35M12 14V35M-32 14L-43 2M23 14L39 25M-8 14V-5" /><circle cx="-36" cy="0" r="4" /></>}
      {type === 3 && <><path d="M-36 30V-18H0V-42H34M-18 30V4H16V-17" /><circle cx="34" cy="-42" r="5" /><circle cx="-36" cy="30" r="5" /></>}
    </g>
  );
}

/**
 * Static mandala artwork with independent, non-overlapping SVG gear rings.
 * The protected centre mask keeps the base image's title crisp and unmoving.
 */
export default function MandalaGears() {
  const rootRef = useRef(null);
  const outerRef = useRef(null);
  const middleRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const mobile = window.matchMedia('(max-width: 767px)').matches;
    const animations = [];
    const context = gsap.context(() => {
      if (!mobile) {
        animations.push(gsap.to(outerRef.current, {
          rotation: -360,
          transformOrigin: '50% 50%',
          duration: 180,
          repeat: -1,
          ease: 'none',
        }));
        animations.push(gsap.to(innerRef.current, {
          rotation: -360,
          transformOrigin: '50% 50%',
          duration: 60,
          repeat: -1,
          ease: 'none',
        }));
      }

      animations.push(gsap.to(middleRef.current, {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: mobile ? 180 : 90,
        repeat: -1,
        ease: 'none',
      }));
      animations.push(gsap.to('.mandala-gear-node', {
        opacity: 1,
        duration: 1.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.17, from: 'random' },
      }));
    }, root);

    const boostRotation = () => {
      animations.forEach((animation) => {
        gsap.to(animation, { timeScale: 1.5, duration: 0.25, overwrite: true });
        gsap.delayedCall(2, () => gsap.to(animation, { timeScale: 1, duration: 0.8, overwrite: true }));
      });
    };
    root.addEventListener('pointerenter', boostRotation);

    return () => {
      root.removeEventListener('pointerenter', boostRotation);
      animations.forEach((animation) => animation.kill());
      context.revert();
    };
  }, []);

  return (
    <section ref={rootRef} className="mandala-gears" aria-label="AI CoLegion animated mandala">
      <header className="mandala-gears-bar">
        <span>Circuit Folk Iconography • Architecture</span>
        <span>VESIT AI Council</span>
      </header>
      <div className="mandala-gears-stage">
        <img className="mandala-gears-base" src={mandalaImage} alt="AI CoLegion circuit folk mandala" />
        <svg className="mandala-gears-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            {/* A solid exclusion zone: no rotating line can pass over the title. */}
            <mask id="mandala-title-clearance">
              <rect width="1600" height="900" fill="white" />
              <rect x="430" y="325" width="740" height="250" rx="92" fill="black" />
            </mask>
          </defs>
          <g mask="url(#mandala-title-clearance)">
            <g ref={outerRef} className="mandala-gear-ring mandala-gear-outer">
              <circle cx="800" cy="450" r="365" />
              <circle cx="800" cy="450" r="320" strokeDasharray="3 14" />
              {OUTER_MOTIFS.map((angle, index) => <OuterMotif key={angle} angle={angle} index={index} />)}
            </g>

            <g ref={middleRef} className="mandala-gear-ring mandala-gear-middle">
              <circle cx="800" cy="450" r="282" className="purple" />
              <circle cx="800" cy="450" r="246" className="blue" strokeDasharray="10 7" />
              {RING_MARKS.map((angle) => (
                <g key={angle} transform={`rotate(${angle} 800 450) translate(800 168)`}>
                  <path className={angle % 60 === 0 ? 'purple' : 'blue'} d="M0 0V-51H33L55-29V-7M0-26H-31L-52-47" />
                  <rect className={angle % 60 === 0 ? 'blue' : 'purple'} x="-15" y="-77" width="30" height="20" rx="3" />
                  <circle className="mandala-gear-node" cx="55" cy="-7" r="5" />
                </g>
              ))}
            </g>

            <g ref={innerRef} className="mandala-gear-ring mandala-gear-inner">
              <circle cx="800" cy="450" r="205" strokeDasharray="2 11" />
            </g>
          </g>
        </svg>
        <i className="mandala-corner mandala-corner-tl" aria-hidden="true">+</i>
        <i className="mandala-corner mandala-corner-tr" aria-hidden="true">+</i>
        <i className="mandala-corner mandala-corner-bl" aria-hidden="true">+</i>
        <i className="mandala-corner mandala-corner-br" aria-hidden="true">+</i>
      </div>
    </section>
  );
}
