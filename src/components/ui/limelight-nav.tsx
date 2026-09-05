import React, { useState, useRef, useLayoutEffect, useEffect, cloneElement } from 'react';

// --- Internal Types and Defaults ---

const DefaultHomeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);
const DefaultCompassIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
  </svg>
);
const DefaultBellIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

export type NavItem = {
  id: string | number;
  icon: React.ReactElement<any>;
  label?: string;
  onClick?: () => void;
  href?: string;
};

const defaultNavItems: NavItem[] = [
  { id: 'default-home', icon: <DefaultHomeIcon />, label: 'Home' },
  { id: 'default-explore', icon: <DefaultCompassIcon />, label: 'Explore' },
  { id: 'default-notifications', icon: <DefaultBellIcon />, label: 'Notifications' },
];

export type LimelightNavProps = {
  items?: NavItem[];
  defaultActiveIndex?: number;
  activeIndex?: number;
  onTabChange?: (index: number) => void;
  className?: string;
  limelightClassName?: string;
  iconContainerClassName?: string;
  iconClassName?: string;
  showLabels?: boolean;
};

/**
 * An adaptive-width navigation bar with a "limelight" effect that highlights the active item.
 */
export const LimelightNav = ({
  items = defaultNavItems,
  defaultActiveIndex = 0,
  activeIndex: controlledActiveIndex,
  onTabChange,
  className = '',
  limelightClassName = '',
  iconContainerClassName = '',
  iconClassName = '',
  showLabels = true,
}: LimelightNavProps) => {
  const [internalActiveIndex, setInternalActiveIndex] = useState(defaultActiveIndex);
  const isControlled = controlledActiveIndex !== undefined;
  const currentIndex = isControlled ? controlledActiveIndex : internalActiveIndex;

  const [isReady, setIsReady] = useState(false);
  const navItemRefs = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>([]);
  const limelightRef = useRef<HTMLDivElement | null>(null);

  const updateLimelightPosition = () => {
    if (items.length === 0) return;

    const limelight = limelightRef.current;
    const activeItem = navItemRefs.current[currentIndex];

    if (limelight && activeItem) {
      const newLeft = activeItem.offsetLeft + activeItem.offsetWidth / 2 - limelight.offsetWidth / 2;
      limelight.style.left = `${newLeft}px`;

      if (!isReady) {
        setTimeout(() => setIsReady(true), 50);
      }
    }
  };

  useLayoutEffect(() => {
    updateLimelightPosition();
  }, [currentIndex, isReady, items]);

  useEffect(() => {
    const handleResize = () => updateLimelightPosition();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentIndex]);

  if (items.length === 0) {
    return null;
  }

  const handleItemClick = (index: number, itemOnClick?: () => void) => {
    if (!isControlled) {
      setInternalActiveIndex(index);
    }
    onTabChange?.(index);
    itemOnClick?.();
  };

  return (
    <nav
      className={`relative inline-flex items-center h-14 md:h-16 rounded-full bg-[#0f0a19]/80 backdrop-blur-xl border border-purple-500/30 shadow-[0_4px_24px_rgba(0,0,0,0.5)] px-3 ${className}`}
      aria-label="Navigation Bar"
    >
      {items.map(({ id, icon, label, onClick }, index) => {
        const isCurrent = currentIndex === index;
        return (
          <button
            key={id}
            type="button"
            ref={el => {
              navItemRefs.current[index] = el;
            }}
            className={`relative z-20 flex h-full cursor-pointer items-center justify-center gap-2 px-3 md:px-5 py-2 rounded-full transition-all duration-200 select-none bg-transparent border-none ${
              isCurrent ? 'text-white' : 'text-slate-400 hover:text-slate-200'
            } ${iconContainerClassName}`}
            onClick={() => handleItemClick(index, onClick)}
            aria-label={label}
          >
            {cloneElement(icon as React.ReactElement<{ className?: string }>, {
              className: `w-5 h-5 transition-all duration-200 ${
                isCurrent ? 'opacity-100 scale-110 text-purple-300 drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]' : 'opacity-60 text-slate-400'
              } ${(icon.props as { className?: string })?.className || ''} ${iconClassName}`,
            })}
            {showLabels && label && (
              <span
                className={`text-xs md:text-sm font-medium tracking-wide transition-all duration-200 ${
                  isCurrent ? 'opacity-100 font-semibold text-white' : 'opacity-70 text-slate-300 hidden sm:inline'
                }`}
              >
                {label}
              </span>
            )}
          </button>
        );
      })}

      {/* Limelight Spotlight Beam */}
      <div
        ref={limelightRef}
        className={`absolute top-0 z-10 w-12 h-[4px] rounded-full bg-gradient-to-r from-purple-400 via-purple-300 to-sky-400 shadow-[0_0_16px_#a855f7] ${
          isReady ? 'transition-[left] duration-300 ease-out' : ''
        } ${limelightClassName}`}
        style={{ left: '-999px' }}
      >
        <div className="absolute left-[-40%] top-[4px] w-[180%] h-14 [clip-path:polygon(10%_100%,30%_0,70%_0,90%_100%)] bg-gradient-to-b from-purple-500/35 via-purple-500/15 to-transparent pointer-events-none" />
      </div>
    </nav>
  );
};
