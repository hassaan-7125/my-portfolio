"use client";

import { motion, useReducedMotion } from "framer-motion";

const techStack = [
  "JavaScript (ES6+)",
  "Node.js",
  "Express.js",
  "React.js",
  "Next.js",
  "MongoDB",
  "Git & GitHub",
  "Postman",
  "Vercel",
];

const capabilities = [
  {
    title: "REST API Design",
    description: "Secure, well-structured endpoints built for real-world use.",
  },
  {
    title: "MVC Architecture",
    description: "Clean separation of models, routes, and views for maintainable code.",
  },
  {
    title: "Database Modeling",
    description: "MongoDB schema design and CRUD operations done right.",
  },
  {
    title: "Full-Stack Delivery",
    description: "From database to deployed frontend, start to finish.",
  },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true, margin: "-50px" } }
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-50px" },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <section id="skills" className="py-8 md:py-10 border-t border-border/20 overflow-hidden relative">
      <div className="max-w-content mx-auto px-6 mb-16">
        <motion.p className="section-eyebrow" {...fadeUp(0)}>
          what I actually work with
        </motion.p>
        <motion.h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary" {...fadeUp(0.1)}>
          Skills
        </motion.h2>
      </div>

      {/* ── Infinite Marquee ── */}
      <motion.div className="mb-20 md:mb-28 relative" {...fadeUp(0.2)}>
        {/* Fading edges */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

        <div className="flex w-fit marquee-track hover:[animation-play-state:paused]">
          {/* Double the list to create a seamless loop. The tailwind config translates it by -50% to complete the loop */}
          <div className="flex gap-4 px-2 w-max animate-marquee">
            {[...techStack, ...techStack].map((tech, i) => (
              <div
                key={i}
                className="font-mono text-sm uppercase tracking-wide px-6 py-3 rounded-pill bg-bg-elevated border border-border text-text-muted hover:text-accent-cyan hover:border-accent-cyan/50 transition-colors whitespace-nowrap"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Capability Cards ── */}
      <div className="max-w-content mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {capabilities.map((cap, index) => (
          <motion.div
            key={index}
            className="gradient-border group"
            {...fadeUp(0.3 + index * 0.1)}
          >
            <div className="relative bg-bg-elevated p-8 rounded-card h-full flex flex-col justify-center transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] group-hover:bg-bg-elevated/80 z-10">
              <h3 className="font-display text-xl font-bold text-text-primary mb-3">
                {cap.title}
              </h3>
              <p className="font-body text-text-muted leading-relaxed">
                {cap.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
