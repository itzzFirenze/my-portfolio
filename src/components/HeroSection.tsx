"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const ROLES = [
   "Full Stack Developer",
   "MERN Specialist",
   "Web3 Explorer",
   "AI Enthusiast",
];

function MeshGradientOrb() {
   const x = useMotionValue(0);
   const y = useMotionValue(0);
   const springX = useSpring(x, { stiffness: 20, damping: 25 });
   const springY = useSpring(y, { stiffness: 20, damping: 25 });

   useEffect(() => {
      const onMouseMove = (e: MouseEvent) => {
         const dx = (e.clientX - window.innerWidth / 2) / window.innerWidth;
         const dy = (e.clientY - window.innerHeight / 2) / window.innerHeight;
         x.set(dx * 50);
         y.set(dy * 50);
      };
      window.addEventListener("mousemove", onMouseMove);
      return () => window.removeEventListener("mousemove", onMouseMove);
   }, [x, y]);

   return (
      <motion.div
         style={{
            position: "absolute",
            right: "-5%",
            top: "50%",
            translateY: "-50%",
            width: "clamp(300px, 45vw, 600px)",
            height: "clamp(300px, 45vw, 600px)",
            borderRadius: "50%",
            background: `
               radial-gradient(circle at 30% 40%, rgba(139, 92, 246, 0.25) 0%, transparent 50%),
               radial-gradient(circle at 70% 60%, rgba(45, 212, 191, 0.18) 0%, transparent 50%),
               radial-gradient(circle at 50% 30%, rgba(245, 158, 11, 0.12) 0%, transparent 60%)
            `,
            filter: "blur(60px)",
            pointerEvents: "none",
            x: springX,
            y: springY,
         }}
      />
   );
}

function RoleRotator() {
   const [index, setIndex] = useState(0);

   useEffect(() => {
      const interval = setInterval(() => {
         setIndex((prev) => (prev + 1) % ROLES.length);
      }, 2800);
      return () => clearInterval(interval);
   }, []);

   return (
      <span
         style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.25rem",
            height: "1.6em",
            overflow: "hidden",
            verticalAlign: "bottom",
         }}
      >
         <AnimatePresence mode="wait">
            <motion.span
               key={ROLES[index]}
               initial={{ y: 30, opacity: 0, filter: "blur(6px)" }}
               animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
               exit={{ y: -30, opacity: 0, filter: "blur(6px)" }}
               transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
               style={{
                  display: "inline-block",
                  background: "linear-gradient(135deg, var(--accent-primary), var(--accent-teal))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontWeight: 600,
               }}
            >
               {ROLES[index]}
            </motion.span>
         </AnimatePresence>
         <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            style={{
               display: "inline-block",
               width: "2px",
               height: "1.2em",
               background: "var(--accent-primary)",
               marginLeft: "2px",
            }}
         />
      </span>
   );
}

// Animated text that reveals characters with stagger
function RevealText({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
   const chars = text.split("");
   return (
      <span aria-label={text} className={className}>
         {chars.map((ch, i) => (
            <motion.span
               key={i}
               initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
               animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
               transition={{
                  delay: delay + i * 0.035,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
               }}
               style={{
                  display: "inline-block",
                  whiteSpace: ch === " " ? "pre" : undefined,
               }}
            >
               {ch}
            </motion.span>
         ))}
      </span>
   );
}

export default function HeroSection() {
   const sectionRef = useRef<HTMLElement>(null);

   const scrollToProjects = () =>
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
   const scrollToContact = () =>
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

   return (
      <section
         ref={sectionRef}
         id="hero"
         style={{
            position: "relative",
            minHeight: "100svh",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
            padding: "0 clamp(1.5rem, 5vw, 4rem)",
         }}
      >
         {/* Background radial glow */}
         <div
            style={{
               position: "absolute",
               inset: 0,
               background:
                  "radial-gradient(ellipse 80% 60% at 30% 50%, rgba(139, 92, 246, 0.08) 0%, transparent 70%)",
               pointerEvents: "none",
            }}
         />

         {/* Mesh gradient orb — right side visual */}
         <MeshGradientOrb />

         {/* Main content — left aligned */}
         <div
            style={{
               position: "relative",
               zIndex: 2,
               maxWidth: 720,
               width: "100%",
            }}
         >
            {/* Status badge */}
            <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.4, duration: 0.5 }}
               style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.35rem 1rem",
                  borderRadius: 999,
                  background: "rgba(139, 92, 246, 0.08)",
                  border: "1px solid rgba(139, 92, 246, 0.2)",
                  marginBottom: "2rem",
               }}
            >
               <span
                  style={{
                     width: 6,
                     height: 6,
                     borderRadius: "50%",
                     background: "#2dd4bf",
                     display: "block",
                     boxShadow: "0 0 10px #2dd4bf",
                     animation: "pulse-glow 2s ease-in-out infinite",
                  }}
               />
               <span
                  style={{
                     fontFamily: "'Fira Code', monospace",
                     fontSize: "0.68rem",
                     letterSpacing: "0.15em",
                     color: "var(--accent-secondary)",
                     textTransform: "uppercase",
                  }}
               >
                  Available for opportunities
               </span>
            </motion.div>

            {/* Headline — editorial treatment */}
            <h1
               style={{
                  fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                  fontSize: "clamp(3rem, 8vw, 5.5rem)",
                  fontWeight: 800,
                  lineHeight: 1.0,
                  letterSpacing: "-0.04em",
                  marginBottom: "0.5rem",
               }}
            >
               <RevealText text="JOEL" delay={0.5} />
               <br />
               <span
                  style={{
                     WebkitTextStroke: "1.5px var(--text-primary)",
                     WebkitTextFillColor: "transparent",
                  }}
               >
                  <RevealText text="ANTONY" delay={0.8} />
               </span>
            </h1>

            {/* Role rotator */}
            <motion.p
               initial={{ opacity: 0, y: 16 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.6, duration: 0.6 }}
               style={{
                  fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
                  color: "var(--text-secondary)",
                  fontWeight: 400,
                  marginBottom: "2.5rem",
                  fontFamily: "'Space Grotesk', sans-serif",
               }}
            >
               <RoleRotator />
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 2.0, duration: 0.6 }}
               style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
            >
               <button
                  onClick={scrollToProjects}
                  className="magnetic-btn gradient-border"
                  style={{
                     padding: "0.9rem 2rem",
                     borderRadius: 999,
                     background: "linear-gradient(135deg, rgba(139, 92, 246, 0.9), rgba(192, 132, 252, 0.9))",
                     color: "#fff",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontWeight: 700,
                     fontSize: "0.88rem",
                     letterSpacing: "0.03em",
                     border: "none",
                     cursor: "pointer",
                     boxShadow: "0 8px 32px rgba(139, 92, 246, 0.4)",
                     transition: "transform 0.25s ease, box-shadow 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.05) translateY(-2px)";
                     (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 16px 48px rgba(139, 92, 246, 0.55)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLButtonElement).style.transform = "";
                     (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 32px rgba(139, 92, 246, 0.4)";
                  }}
               >
                  <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                     View Projects <ArrowRight size={16} />
                  </span>
               </button>

               <button
                  onClick={scrollToContact}
                  className="magnetic-btn glass-subtle"
                  style={{
                     padding: "0.9rem 2rem",
                     borderRadius: 999,
                     background: "rgba(255, 255, 255, 0.04)",
                     color: "var(--text-primary)",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontWeight: 700,
                     fontSize: "0.88rem",
                     letterSpacing: "0.03em",
                     border: "1.5px solid rgba(255, 255, 255, 0.1)",
                     cursor: "pointer",
                     backdropFilter: "blur(12px)",
                     transition: "transform 0.25s ease, border-color 0.3s ease, background 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(139, 92, 246, 0.4)";
                     (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.05) translateY(-2px)";
                     (e.currentTarget as HTMLButtonElement).style.background = "rgba(139, 92, 246, 0.08)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255, 255, 255, 0.1)";
                     (e.currentTarget as HTMLButtonElement).style.transform = "";
                     (e.currentTarget as HTMLButtonElement).style.background = "rgba(255, 255, 255, 0.04)";
                  }}
               >
                  Contact Me
               </button>
            </motion.div>
         </div>

         {/* Scroll indicator — bottom center */}
         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8, duration: 0.8 }}
            style={{
               position: "absolute",
               bottom: "2rem",
               left: "50%",
               transform: "translateX(-50%)",
               display: "flex",
               flexDirection: "column",
               alignItems: "center",
               gap: "0.4rem",
               zIndex: 2,
            }}
         >
            <motion.div
               animate={{ y: [0, 6, 0] }}
               transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
               <ChevronDown size={20} style={{ color: "var(--text-muted)", opacity: 0.6 }} />
            </motion.div>
         </motion.div>
      </section>
   );
}
