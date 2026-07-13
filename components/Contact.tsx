"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* ─── Magnetic Button ─── */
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

export default function Contact() {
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
    <footer className="relative pt-8 md:pt-10 border-t border-border/20 overflow-hidden">
      
      {/* ── Background Glow ── */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px]"
            style={{
              background:
                "radial-gradient(circle at bottom, rgba(167,139,250,0.1) 0%, rgba(94,234,212,0.05) 40%, transparent 70%)",
              filter: "blur(60px)",
            }}
          />
        </div>
      )}

      {/* ── Contact Section ── */}
      <section id="contact" className="relative z-10 max-w-content mx-auto px-6 pb-24 md:pb-32 text-center">
        <motion.p className="section-eyebrow" {...fadeUp(0)}>
          let&apos;s build something
        </motion.p>
        
        <motion.h2 
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-text-primary max-w-4xl mx-auto leading-[1.1] mb-8" 
          {...fadeUp(0.1)}
        >
          Got something to build? <br className="hidden md:block" />
          <span className="gradient-text">Let&apos;s ship it.</span>
        </motion.h2>
        
        <motion.p 
          className="text-lg text-text-muted font-body max-w-2xl mx-auto leading-relaxed mb-12 md:mb-16"
          {...fadeUp(0.2)}
        >
          I&apos;m currently open for freelance projects and remote roles. If you need a full-stack
          developer who cares about architecture as much as aesthetics, send me a message.
        </motion.p>
        
        <motion.div {...fadeUp(0.3)}>
          <MagneticButton
            href="mailto:muhammadhassaantariq7125@gmail.com"
            className="inline-flex items-center justify-center bg-gradient-signal text-bg font-bold px-10 py-5 rounded-pill text-base tracking-wide hover:shadow-glow-signal transition-shadow duration-300"
          >
            Say Hello
          </MagneticButton>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <div className="relative z-10 border-t border-border/20 py-8">
        <div className="max-w-content mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted font-body">
            © {new Date().getFullYear()} Muhammad Hassaan Tariq. Built with Next.js & Framer Motion.
          </p>
          
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/hassaan-7125"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono tracking-wide text-text-muted hover:text-accent-cyan transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-hassaan-tariq-618762312"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono tracking-wide text-text-muted hover:text-accent-cyan transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
