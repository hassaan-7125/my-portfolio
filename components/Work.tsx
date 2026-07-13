"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import Image from "next/image";

/* ─── 3D Tilt Card Wrapper ─── */
function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || shouldReduceMotion) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: shouldReduceMotion ? 0 : rotateX,
        rotateY: shouldReduceMotion ? 0 : rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative rounded-[24px] border border-border bg-bg-elevated/40 flex flex-col md:flex-row overflow-hidden group"
    >
      {children}
    </motion.div>
  );
}

/* ─── ADAGDS Custom Visual ─── */
function AdagdsVisual() {
  const [step, setStep] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => (s >= 7 ? 0 : s + 1));
    }, 700);
    return () => clearInterval(timer);
  }, []);

  const highlightClass = "text-accent-cyan bg-accent-cyan/10 -mx-2 px-2 rounded";
  const defaultClass = "text-text-primary/70";

  return (
    <div className="w-full h-full min-h-[300px] md:min-h-full grid grid-cols-2 p-4 md:p-6 gap-4 bg-[#090C15]">
      {/* JSON Code Block */}
      <div className="bg-[#05070D] border border-border/50 rounded-lg p-4 font-mono text-[10px] md:text-xs leading-relaxed flex flex-col justify-center overflow-x-auto">
        <div className="text-text-muted mb-2">config.json</div>
        <div className="transition-colors duration-300 text-text-primary/70">{`{`}</div>
        
        <div className={`transition-colors duration-300 ${step === 1 && !shouldReduceMotion ? highlightClass : defaultClass}`}>
          &nbsp;&nbsp;<span className="text-accent-cyan">&quot;type&quot;</span>: <span className="text-accent-violet">&quot;card&quot;</span>,
        </div>
        
        <div className={`transition-colors duration-300 ${step === 2 && !shouldReduceMotion ? highlightClass : defaultClass}`}>
          &nbsp;&nbsp;<span className="text-accent-cyan">&quot;title&quot;</span>: <span className="text-accent-violet">&quot;Welcome&quot;</span>,
        </div>
        
        <div className={`transition-colors duration-300 ${step >= 3 && step <= 6 && !shouldReduceMotion ? highlightClass : defaultClass}`}>
          &nbsp;&nbsp;<span className="text-accent-cyan">&quot;fields&quot;</span>: [
        </div>
        
        <div className={`transition-colors duration-300 ${step === 4 && !shouldReduceMotion ? highlightClass : defaultClass}`}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-accent-violet">&quot;email&quot;</span>,
        </div>
        
        <div className={`transition-colors duration-300 ${step === 5 && !shouldReduceMotion ? highlightClass : defaultClass}`}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-accent-violet">&quot;password&quot;</span>
        </div>
        
        <div className={`transition-colors duration-300 ${step >= 3 && step <= 6 && !shouldReduceMotion ? highlightClass : defaultClass}`}>
          &nbsp;&nbsp;]
        </div>
        
        <div className="transition-colors duration-300 text-text-primary/70">{`}`}</div>
      </div>

      {/* Generated UI Preview */}
      <div className="bg-bg-elevated/30 border border-border/50 rounded-lg flex items-center justify-center p-4 relative overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMGgyMHYyMEgwem0xOSAxOVYxSDF2MThoMTh6IiBmaWxsPSIjMjMyQTQ1IiBmaWxsLW9wYWNpdHk9IjAuMiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] opacity-50" />
        
        <div 
          className={`relative w-full max-w-[200px] bg-bg border border-border rounded-lg p-5 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
            ${step >= 1 || shouldReduceMotion ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'}`}
        >
          {/* Title block */}
          <div 
            className={`h-4 w-20 bg-text-primary/80 rounded mb-5 transition-all duration-500 delay-100
              ${step >= 2 || shouldReduceMotion ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`}
          />
          
          {/* Input 1 */}
          <div 
            className={`h-8 w-full bg-bg-elevated border border-border/60 rounded mb-3 transition-all duration-500 delay-100
              ${step >= 4 || shouldReduceMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
          />
          
          {/* Input 2 */}
          <div 
            className={`h-8 w-full bg-bg-elevated border border-border/60 rounded transition-all duration-500 delay-100
              ${step >= 5 || shouldReduceMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
          />
          
          {/* Submit Button (fades in at the end) */}
          <div 
            className={`h-8 w-full bg-gradient-signal rounded mt-5 opacity-80 transition-all duration-500 delay-200
              ${step >= 6 || shouldReduceMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
          />
        </div>
      </div>
    </div>
  );
}


/* ─── Main Work Component ─── */
export default function Work() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true, margin: "-100px" } }
      : {
          initial: { opacity: 0, y: 32 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-100px" },
          transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <section id="work" className="py-8 md:py-10 border-t border-border/20">
      <div className="max-w-content mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <motion.p className="section-eyebrow" {...fadeUp(0)}>
            things I&apos;ve shipped
          </motion.p>
          <motion.h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary" {...fadeUp(0.1)}>
            Selected Work
          </motion.h2>
        </div>

        <div className="flex flex-col gap-24 md:gap-32">
          
          {/* ── CARD 1: TheDietInventory ── */}
          <motion.div {...fadeUp(0.15)}>
            <TiltCard>
              {/* Image side */}
              <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-full bg-black/20 border-b md:border-b-0 md:border-r border-border/50 group-hover:border-border transition-colors">
                <Image
                  src="/images/projects/dietinventory-1.png"
                  alt="TheDietInventory Primary View"
                  fill
                  className="object-cover object-top opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0"
                />
                <Image
                  src="/images/projects/dietinventory-2.png"
                  alt="TheDietInventory Secondary View"
                  fill
                  className="object-cover object-top opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
                />
              </div>
              
              {/* Content side */}
              <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center" style={{ transform: "translateZ(30px)" }}>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["React.js", "Node.js", "Express", "MongoDB", "MVC"].map((tag) => (
                    <span key={tag} className="mono-label px-3 py-1 rounded-pill bg-bg border border-border/50">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="font-display text-3xl font-bold text-text-primary mb-2">
                  TheDietInventory
                </h3>
                <p className="text-accent-violet font-medium mb-6">
                  Full-Stack Developer · MERN Stack
                </p>
                
                <p className="text-text-muted font-body leading-relaxed">
                  A full health and scheduling platform. React frontend, custom Node.js/Express
                  backend, built on strict MVC architecture. Secure REST APIs handle real-time data tracking,
                  authentication, and content management — built in direct collaboration with a professional
                  nutritionist to turn real business requirements into a working product.
                </p>
              </div>
            </TiltCard>
          </motion.div>

          {/* ── CARD 2: ADAGDS ── */}
          <motion.div {...fadeUp(0.3)}>
            <TiltCard>
              {/* Custom Animated Visual side */}
              <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-[400px] bg-black/20 border-b md:border-b-0 md:border-r border-border/50 group-hover:border-border transition-colors overflow-hidden">
                <AdagdsVisual />
              </div>
              
              {/* Content side */}
              <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center" style={{ transform: "translateZ(30px)" }}>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["React.js", "JSON", "Vercel"].map((tag) => (
                    <span key={tag} className="mono-label px-3 py-1 rounded-pill bg-bg border border-border/50">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="font-display text-3xl font-bold text-text-primary mb-2">
                  ADAGDS
                </h3>
                <p className="text-accent-violet font-medium mb-6">
                  Software Architect
                </p>
                
                <p className="text-text-muted font-body leading-relaxed">
                  A React-based engine that parses raw JSON configuration files and instantly
                  generates production-ready frontend layouts — eliminating manual frontend boilerplate entirely.
                  Connected directly to automated Vercel deployment pipelines for rapid shipping.
                </p>
              </div>
            </TiltCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
