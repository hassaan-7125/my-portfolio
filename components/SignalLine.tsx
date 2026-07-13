"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

type SectionData = { id: string; label?: string };

const sections: SectionData[] = [
  { id: "hero-heading" },
  { id: "about" },
  { id: "skills" },
  { id: "work" },
  { id: "experience" },
  { id: "contact", label: "200 OK" },
];

export default function SignalLine() {
  const prefersReducedMotion = useReducedMotion();
  
  // Use absolute scrollY for 1:1 pixel-perfect tracking
  const { scrollY } = useScroll();

  const [activeIndex, setActiveIndex] = useState(0);
  const [nodePositions, setNodePositions] = useState<number[]>([]);
  const [lastNodeTop, setLastNodeTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);

  useEffect(() => {
    const calculatePositions = () => {
      setViewportHeight(window.innerHeight);
      
      const positions = sections.map(({ id }, index) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        
        // The hero heading is exactly where we want the first node.
        // For other sections, we add a slight offset so it visually aligns with the text.
        return absoluteTop - 64 + (index === 0 ? 16 : 48);
      });
      
      setNodePositions(positions);
      if (positions.length > 0) {
        setLastNodeTop(positions[positions.length - 1]);
      }
    };

    const handleScroll = () => {
      let current = 0;
      sections.forEach(({ id }, index) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // activate node when it crosses the middle of the viewport
        if (rect.top <= window.innerHeight * 0.45) {
          current = index;
        }
      });
      setActiveIndex(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", calculatePositions);

    setTimeout(calculatePositions, 100);
    calculatePositions();
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", calculatePositions);
    };
  }, []);

  // Map the dot and line to EXACTLY the vertical center of the viewport.
  // It stops growing/moving when it hits the last node's position.
  const dotTop = useTransform(scrollY, (y) => {
    if (typeof window === "undefined" || viewportHeight === 0) return 0;
    const centerOfScreen = y + viewportHeight / 2 - 64;
    return Math.min(centerOfScreen, lastNodeTop);
  });

  const gradientHeight = useTransform(dotTop, (val) => Math.max(0, val - 40));

  if (prefersReducedMotion) return null;

  return (
    <div
      className="absolute top-16 bottom-0 left-0 w-[40px] md:w-[64px] z-[-1] pointer-events-none flex justify-center"
      aria-hidden="true"
    >
      <div
        className="relative w-full flex justify-center"
        style={{ height: lastNodeTop > 0 ? `${lastNodeTop}px` : "100%" }}
      >
        {/* ── Base line (muted) ── */}
        <div className="absolute top-[40px] bottom-0 w-px bg-border/40" />

        {/* ── Gradient fill – grows from top to dot position ── */}
        <motion.div
          className="absolute w-px origin-top"
          style={{
            top: 40,
            height: gradientHeight,
            background: "linear-gradient(to bottom, #5EEAD4, #A78BFA)",
          }}
        />

        {/* ── Traveling glow dot ── */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: dotTop,
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #5EEAD4, #A78BFA)",
            boxShadow:
              "0 0 10px rgba(94,234,212,0.6), 0 0 20px rgba(167,139,250,0.3), 0 0 40px rgba(94,234,212,0.15)",
            marginTop: "-5px",
          }}
        />

        {/* ── Hardcoded First Node (Request Initiated) ── */}
        <div
          className="absolute left-1/2 -translate-x-1/2 flex items-center"
          style={{ top: 40 }}
        >
          {/* Node circle */}
          <div
            className="w-3 h-3 rounded-full absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              background: "linear-gradient(135deg, #5EEAD4, #A78BFA)",
              boxShadow: "0 0 8px rgba(94,234,212,0.35), 0 0 16px rgba(167,139,250,0.2)",
            }}
          />
          {/* Label Above */}
          <span
            className="absolute bottom-4 left-1/2 -ml-[12px] md:-ml-[20px] whitespace-nowrap font-mono text-[10px] uppercase tracking-[1.5px] text-accent-cyan"
          >
            REQUEST INITIATED
          </span>
        </div>

        {/* ── Section nodes ── */}
        {sections.map(({ id, label }, index) => {
          const isActive = index <= activeIndex;
          const topPosition = nodePositions[index];

          // Don't render until we have valid positions
          if (topPosition === undefined || topPosition === 0) return null;

          return (
            <div
              key={id}
              className="absolute left-1/2 -translate-x-1/2 flex items-center"
              style={{ top: topPosition }}
            >
              {/* Node circle */}
              <div
                className="w-3 h-3 rounded-full border-2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={
                  isActive
                    ? {
                        background: "linear-gradient(135deg, #5EEAD4, #A78BFA)",
                        borderColor: "transparent",
                        boxShadow:
                          "0 0 8px rgba(94,234,212,0.35), 0 0 16px rgba(167,139,250,0.2)",
                      }
                    : {
                        borderColor: "var(--border)",
                        background: "var(--bg)",
                      }
                }
              />

              {/* Label (last node only) */}
              {label && (
                <span
                  className={`absolute whitespace-nowrap font-mono text-[10px] uppercase tracking-[1.5px] transition-colors duration-500 top-4 left-1/2 -translate-x-1/2 ${
                    isActive ? "text-accent-cyan" : "text-text-muted/40"
                  }`}
                >
                  {label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
