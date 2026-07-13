"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* ─── Headline word data ─── */
const headlineWords = [
  { text: "I", gradient: false },
  { text: "build", gradient: false },
  { text: "backends", gradient: false },
  { text: "that", gradient: false },
  { text: "don\u2019t", gradient: true },
  { text: "fall", gradient: true },
  { text: "over.", gradient: true },
];

/* ─── Animation variants ─── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.3,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/* ─── Magnetic button ────────────────────────
   Shifts subtly toward the cursor when hovered
   within ~40px of the button's edge             */
function MagneticButton({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setPos({
      x: (e.clientX - centerX) * 0.15,
      y: (e.clientY - centerY) * 0.15,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      className="inline-block p-10 -m-10"
    >
      <motion.a
        ref={btnRef}
        href={href}
        animate={pos}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        className={className}
      >
        {children}
      </motion.a>
    </div>
  );
}

/* ─── Hero section ─── */
export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4 } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-24 pb-4 md:pt-32 md:pb-6"
    >
      {/* ── Background blob ── */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] xl:w-[900px] xl:h-[900px] animate-drift"
            style={{
              background:
                "radial-gradient(circle, rgba(94,234,212,0.3) 0%, rgba(167,139,250,0.2) 40%, transparent 70%)",
              filter: "blur(90px)",
              opacity: 0.16,
            }}
          />
        </div>
      )}

      {/* ── Content ── */}
      <div className="relative z-10 max-w-content mx-auto px-6 w-full">
        {/* Eyebrow */}
        <motion.p className="mono-label mb-6 md:mb-8" {...fadeUp(0.1)}>
          role: Full-Stack MERN Developer · location: Lahore, PK
        </motion.p>

        {/* Headline — word-by-word stagger OR simple fade for reduced motion */}
        <div id="hero-heading">
          {shouldReduceMotion ? (
          <motion.h1
            className="font-display font-bold text-[36px] md:text-[64px] xl:text-[80px] leading-[1.08] tracking-tight mb-6 md:mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            I build backends that{" "}
            <span className="gradient-text">don&apos;t fall over.</span>
          </motion.h1>
        ) : (
          <motion.h1
            className="font-display font-bold text-[36px] md:text-[64px] xl:text-[80px] leading-[1.08] tracking-tight mb-6 md:mb-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {headlineWords.map((word, i) => (
              <motion.span
                key={i}
                className={`inline-block mr-[0.22em] ${
                  word.gradient ? "gradient-text" : "text-text-primary"
                }`}
                variants={wordVariants}
              >
                {word.text}
              </motion.span>
            ))}
          </motion.h1>
        )}
        </div>

        {/* Subtext */}
        <motion.p
          className="text-lg leading-relaxed text-text-muted max-w-[560px] mb-10 md:mb-12 font-body"
          {...fadeUp(0.65)}
        >
          Full-stack developer specializing in Node.js, Express, React, and
          MongoDB — with a backend-first mindset. I care about whether your API
          holds up under real use, not just whether the demo looks nice.
        </motion.p>

        {/* CTA row */}
        <motion.div
          className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5"
          {...fadeUp(0.85)}
        >
          {/* Primary — magnetic hover */}
          <MagneticButton
            href="#work"
            className="inline-flex items-center justify-center bg-gradient-signal text-bg font-semibold px-8 py-3.5 rounded-pill text-sm tracking-wide hover:shadow-glow-signal transition-shadow duration-300"
          >
            View Work
          </MagneticButton>

          {/* Ghost CTA */}
          <a
            href="#contact"
            className="inline-flex items-center justify-center border border-border text-text-primary font-semibold px-8 py-3.5 rounded-pill text-sm tracking-wide hover:border-accent-cyan hover:text-accent-cyan transition-all duration-300"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
