"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const experiences = [
  {
    role: "Backend Development Intern",
    company: "Arch Tech",
    date: "Dec 2025 · 1 Month",
    description:
      "Built and maintained RESTful API endpoints with Node.js and Express.js following MVC architecture. Assisted with database integration and CRUD operations to improve backend reliability.",
  },
];

/* ── Individual Timeline Entry ── */
function TimelineEntry({
  entry,
  index,
}: {
  entry: typeof experiences[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-30% 0px -30% 0px" });
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = shouldReduceMotion
    ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true, margin: "-50px" } }
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-50px" },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <div ref={ref} className="relative pl-8 md:pl-0">
      
      {/* ── Timeline Dot ── */}
      <div className="absolute left-0 md:left-1/2 -translate-x-[5px] md:-translate-x-1/2 top-1.5 md:top-2 w-[11px] h-[11px] flex items-center justify-center z-10">
        <div
          className={`w-full h-full rounded-full border-2 transition-all duration-500 ${
            isInView || shouldReduceMotion
              ? "bg-gradient-signal border-transparent shadow-[0_0_12px_rgba(94,234,212,0.5),0_0_24px_rgba(167,139,250,0.4)]"
              : "bg-bg border-border"
          }`}
        />
      </div>

      <motion.div
        className={`md:w-1/2 flex flex-col ${
          index % 2 === 0
            ? "md:pr-12 md:text-right md:items-end"
            : "md:pl-12 md:ml-auto md:text-left md:items-start"
        }`}
        {...fadeUp}
      >
        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-center md:items-start lg:items-center gap-2 sm:gap-4 md:gap-2 lg:gap-4 mb-2">
          <h3 className="font-display text-2xl font-bold text-text-primary">
            {entry.role}
          </h3>
          <span className="hidden sm:inline-block md:hidden lg:inline-block text-border">|</span>
          <span className="text-accent-cyan font-mono text-sm tracking-wide">
            {entry.company}
          </span>
        </div>
        <div className="mono-label mb-4 text-text-muted/60">{entry.date}</div>
        <p className="text-text-muted font-body leading-relaxed max-w-[480px]">
          {entry.description}
        </p>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUpHeader = shouldReduceMotion
    ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true, margin: "-50px" } }
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-50px" },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <section id="experience" className="py-8 md:py-10 border-t border-border/20">
      <div className="max-w-content mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16 md:mb-24 text-center">
          <motion.p className="section-eyebrow" {...fadeUpHeader}>
            where I&apos;ve worked
          </motion.p>
          <motion.h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary" {...fadeUpHeader}>
            Experience
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Line */}
          <div className="absolute top-0 bottom-0 left-0 md:left-1/2 w-px bg-border/40 -translate-x-1/2" />
          
          <div className="flex flex-col gap-16 md:gap-24">
            {experiences.map((entry, index) => (
              <TimelineEntry key={index} entry={entry} index={index} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
