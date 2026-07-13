"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

function Counter({ from, to, suffix, duration = 2 }: { from: number; to: number; suffix: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const shouldReduceMotion = useReducedMotion();
  
  const motionValue = useMotionValue(from);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
    restDelta: 0.001
  });

  useEffect(() => {
    if (inView && !shouldReduceMotion) {
      motionValue.set(to);
    } else if (shouldReduceMotion) {
      motionValue.set(to);
    }
  }, [inView, motionValue, to, shouldReduceMotion]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US").format(Math.floor(latest)) + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref}>{shouldReduceMotion ? to + suffix : from + suffix}</span>;
}

export default function About() {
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
    <section id="about" className="py-8 md:py-10 border-t border-border/20 relative">
      <div className="max-w-content mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 lg:gap-16">
        
        {/* Left Column */}
        <div>
          <motion.p className="section-eyebrow" {...fadeUp(0)}>
            the part before the demo
          </motion.p>
          <motion.h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-6" {...fadeUp(0.1)}>
            About
          </motion.h2>
          <motion.p className="text-lg leading-relaxed text-text-muted font-body" {...fadeUp(0.2)}>
            I&apos;m a Software Engineering undergraduate at COMSATS University Islamabad (Class of
            2027), based in Lahore. I build full-stack applications with the MERN stack, but I lean
            backend-first — clean REST APIs, proper MVC structure, code that&apos;s easy for the next developer to
            pick up. On the frontend side I build dynamic, component-driven interfaces with React and Next.js.
            Currently open to freelance projects, remote roles, and internships.
          </motion.p>
        </div>

        {/* Right Column: Stat Block */}
        <div className="flex flex-col justify-center gap-8 md:pl-10">
          
          <motion.div className="flex flex-col" {...fadeUp(0.3)}>
            <span className="font-display text-5xl lg:text-6xl font-bold text-text-primary mb-2">
              <Counter from={0} to={2} suffix="+" />
            </span>
            <span className="mono-label text-accent-cyan">Production Projects Shipped</span>
          </motion.div>
          
          <div className="w-full h-px bg-border/50" />
          
          <motion.div className="flex flex-col" {...fadeUp(0.4)}>
            <span className="font-display text-5xl lg:text-6xl font-bold text-text-primary mb-2">
              <Counter from={0} to={100} suffix="%" />
            </span>
            <span className="mono-label text-accent-cyan">MVC Architecture Discipline</span>
          </motion.div>
          
          <div className="w-full h-px bg-border/50" />
          
          <motion.div className="flex flex-col" {...fadeUp(0.5)}>
            <span className="font-display text-5xl lg:text-6xl font-bold text-text-primary mb-2">
              Full-Stack
            </span>
            <span className="mono-label text-accent-cyan">Database to Deployment</span>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
