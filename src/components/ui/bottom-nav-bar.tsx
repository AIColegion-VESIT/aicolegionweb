import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type NavItem = {
  label: string;
  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
    "aria-hidden"?: boolean | "true" | "false";
    className?: string;
  }>;
  onClick?: () => void;
};

export type BottomNavBarProps = {
  className?: string;
  defaultIndex?: number;
  activeIndex?: number;
  items?: NavItem[];
  stickyBottom?: boolean;
  onTabChange?: (index: number) => void;
};

// Fixed width the label expands into — inactive buttons NEVER shrink
const LABEL_WIDTH = 58;

const SPRING = {
  type: "spring" as const,
  stiffness: 400,
  damping: 36,
  mass: 0.7,
};

export function BottomNavBar({
  className,
  defaultIndex = 0,
  activeIndex: controlledActiveIndex,
  items = [],
  stickyBottom = false,
  onTabChange,
}: BottomNavBarProps) {
  const [internalIndex, setInternalIndex] = useState(defaultIndex);
  const isControlled = controlledActiveIndex !== undefined;
  const activeIndex = isControlled ? controlledActiveIndex : internalIndex;

  const handleClick = (idx: number, cb?: () => void) => {
    if (!isControlled) setInternalIndex(idx);
    onTabChange?.(idx);
    cb?.();
  };

  return (
    /*
      Outer shell: carries the visual styling (border, glow shadow, glass bg).
      Does NOT have overflow:hidden so the box-shadow renders correctly.
      Height is fixed — nothing inside can push it taller.
    */
    <motion.nav
      role="navigation"
      aria-label="Site Navigation"
      initial={{ y: -12, opacity: 0, scale: 0.95 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ ...SPRING, stiffness: 300, damping: 22, delay: 0.06 }}
      className={cn(
        "relative h-[52px] rounded-full",
        "w-max max-w-[94vw] min-w-[280px]",
        // Glass surface — outer shell only
        "bg-[rgba(10,10,10,0.92)] backdrop-blur-2xl",
        "border border-white/[0.08]",
        // Outer glow + depth shadow (NOT clipped by overflow:hidden on inner)
        "shadow-[0_0_0_1px_rgba(245,158,11,0.20),0_8px_32px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)]",
        stickyBottom && "fixed inset-x-0 bottom-5 mx-auto z-50",
        className,
      )}
    >
      {/*
        Inner row: overflow:hidden + rounded-full so child elements
        (active pill background, labels) are CLIPPED to the pill shape.
        Padding here keeps buttons away from the curved edges.
      */}
      <div className="flex items-center h-full w-full overflow-hidden rounded-full px-[5px] gap-[3px]">
        {items.map((item, idx) => {
          const Icon = item.icon;
          const isActive = activeIndex === idx;

          return (
            <motion.button
              key={item.label}
              type="button"
              onClick={() => handleClick(idx, item.onClick)}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              whileTap={{ scale: 0.90 }}
              transition={SPRING}
              className={cn(
                // Fixed min-width guarantees inactive icons never squish
                "relative inline-flex items-center justify-center shrink-0",
                "min-w-[44px] h-[42px]",
                "px-3 rounded-full",
                "cursor-pointer select-none",
                isActive ? "text-white" : "text-white/40 hover:text-white/70",
                "transition-colors duration-150",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50",
              )}
            >
              {/* Active pill background — layoutId slides between buttons */}
              {isActive && (
                <motion.span
                  layoutId="nav-active-bg"
                  className={cn(
                    // Inset slightly from button edges so it doesn't touch nav border
                    "absolute inset-[1px] rounded-full",
                    "bg-gradient-to-br from-amber-500/35 via-yellow-600/22 to-amber-700/15",
                    "border border-amber-400/40 shadow-[inset_0_1px_0_rgba(254,240,138,0.20)]",
                  )}
                  transition={SPRING}
                />
              )}

              {/* Icon — always visible, vertically centred */}
              <span className="relative z-10 flex shrink-0 items-center justify-center leading-[0]">
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.2 : 1.75}
                  aria-hidden="true"
                  className={cn(
                    "transition-all duration-200",
                    isActive
                      ? "text-amber-200 drop-shadow-[0_0_8px_rgba(245,158,11,0.85)]"
                      : "text-white/40",
                  )}
                />
              </span>

              {/* Label — expands into fixed slot; sibling buttons never shift */}
              <motion.div
                initial={false}
                animate={{
                  width: isActive ? LABEL_WIDTH : 0,
                  opacity: isActive ? 1 : 0,
                  marginLeft: isActive ? 6 : 0,
                }}
                transition={{
                  width: SPRING,
                  opacity: { duration: 0.16, ease: "easeInOut" },
                  marginLeft: { duration: 0.16, ease: "easeInOut" },
                }}
                className="relative z-10 overflow-hidden flex items-center"
                aria-hidden={!isActive}
              >
                <span
                  className={cn(
                    "whitespace-nowrap",
                    "text-[13px] font-semibold tracking-[0.01em] leading-none",
                    isActive ? "text-white" : "text-transparent",
                  )}
                  title={item.label}
                >
                  {item.label}
                </span>
              </motion.div>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}

export default BottomNavBar;
