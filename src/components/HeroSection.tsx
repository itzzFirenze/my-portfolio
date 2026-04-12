"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Floating UI element that follows the mouse with spring physics (antigravity effect)
function FloatingOrb({
   size,
   color,
   initial,
   delay,
}: {
   size: number;
   color: string;
   initial: { x: number; y: number };
   delay: number;
}) {
   const x = useMotionValue(initial.x);
   const y = useMotionValue(initial.y);
   const springX = useSpring(x, { stiffness: 30, damping: 20 });
   const springY = useSpring(y, { stiffness: 30, damping: 20 });

   useEffect(() => {
      const onMouseMove = (e: MouseEvent) => {
         // Subtle attraction toward cursor (not full follow, just a drift)
         const dx = e.clientX - window.innerWidth / 2;
         const dy = e.clientY - window.innerHeight / 2;
         x.set(initial.x + dx * 0.04);
         y.set(initial.y + dy * 0.04);
      };
      window.addEventListener("mousemove", onMouseMove);
      return () => window.removeEventListener("mousemove", onMouseMove);
   }, [initial.x, initial.y, x, y]);

   return (
      <motion.div
         style={{
            position: "absolute",
            width: size,
            height: size,
            borderRadius: "50%",
            background: color,
            filter: "blur(1px)",
            x: springX,
            y: springY,
            opacity: 0.85,
         }}
         animate={{
            y: [initial.y, initial.y - 18, initial.y],
            rotate: [0, 5, -3, 0],
         }}
         transition={{
            duration: 6 + delay,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
         }}
      />
   );
}

// Animated text that reveals characters one by one
function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
   const chars = text.split("");
   return (
      <span aria-label={text}>
         {chars.map((ch, i) => (
            <motion.span
               key={i}
               initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
               animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
               transition={{ delay: delay + i * 0.04, duration: 0.4, ease: "easeOut" }}
               style={{ display: "inline-block", whiteSpace: ch === " " ? "pre" : undefined }}
            >
               {ch}
            </motion.span>
         ))}
      </span>
   );
}

export default function HeroSection() {
   const sectionRef = useRef<HTMLElement>(null);
   const [mouseXY, setMouseXY] = useState({ x: 0, y: 0 });

   useEffect(() => {
      const onMove = (e: MouseEvent) => {
         if (!sectionRef.current) return;
         const rect = sectionRef.current.getBoundingClientRect();
         setMouseXY({
            x: (e.clientX - rect.width / 2) / rect.width,
            y: (e.clientY - rect.height / 2) / rect.height,
         });
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
   }, []);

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
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            textAlign: "center",
            padding: "0 1.5rem",
         }}
      >
         {/* ─── Background radial glow ─── */}
         <div
            style={{
               position: "absolute",
               inset: 0,
               background:
                  "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(99,102,241,0.12) 0%, transparent 70%)",
               pointerEvents: "none",
            }}
         />
         {/* Mouse-parallax radial */}
         <motion.div
            style={{
               position: "absolute",
               width: 600,
               height: 600,
               borderRadius: "50%",
               background:
                  "radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)",
               pointerEvents: "none",
               left: "50%",
               top: "50%",
               translateX: "-50%",
               translateY: "-50%",
            }}
            animate={{
               x: mouseXY.x * 60,
               y: mouseXY.y * 60,
            }}
            transition={{ type: "spring", stiffness: 40, damping: 30 }}
         />

         {/* ─── Floating orbs ─── */}
         <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <FloatingOrb
               size={48} color="rgba(99,102,241,0.6)"
               initial={{ x: -200, y: -100 }} delay={0}
            />
            <FloatingOrb
               size={24} color="rgba(34,211,238,0.7)"
               initial={{ x: 220, y: -140 }} delay={1.2}
            />
            <FloatingOrb
               size={36} color="rgba(139,92,246,0.5)"
               initial={{ x: -280, y: 80 }} delay={0.6}
            />
            <FloatingOrb
               size={18} color="rgba(16,185,129,0.7)"
               initial={{ x: 300, y: 120 }} delay={2}
            />
            <FloatingOrb
               size={60} color="rgba(99,102,241,0.15)"
               initial={{ x: 180, y: 160 }} delay={0.3}
            />
            <FloatingOrb
               size={14} color="rgba(34,211,238,0.8)"
               initial={{ x: -160, y: 160 }} delay={1.8}
            />

            {/* Floating code tags */}
            {[
               { text: "<React />", x: "8%", y: "22%", delay: 0.4 },
               { text: "{ MERN }", x: "80%", y: "18%", delay: 0.9 },
               { text: "blockchain", x: "85%", y: "70%", delay: 1.4 },
               { text: "next.js", x: "5%", y: "72%", delay: 0.7 },
               { text: "AI / ML", x: "50%", y: "88%", delay: 1.1 },
            ].map((tag) => (
               <motion.div
                  key={tag.text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 0.35, y: 0 }}
                  transition={{ delay: tag.delay + 1, duration: 0.8 }}
                  style={{
                     position: "absolute",
                     left: tag.x,
                     top: tag.y,
                     fontFamily: "'Fira Code', monospace",
                     fontSize: "0.7rem",
                     color: "var(--accent-cyan)",
                     background: "rgba(34,211,238,0.06)",
                     border: "1px solid rgba(34,211,238,0.15)",
                     padding: "0.25rem 0.6rem",
                     borderRadius: "0.375rem",
                     backdropFilter: "blur(4px)",
                     userSelect: "none",
                     animation: `float-gentle ${5 + parseFloat(tag.delay.toString())}s ease-in-out infinite`,
                  }}
               >
                  {tag.text}
               </motion.div>
            ))}
         </div>

         {/* ─── Main content ─── */}
         <div style={{ position: "relative", zIndex: 2, maxWidth: 800 }}>
            {/* Role badge */}
            <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.3, duration: 0.5 }}
               style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.35rem 1rem",
                  borderRadius: 999,
                  background: "rgba(99,102,241,0.1)",
                  border: "1px solid rgba(99,102,241,0.25)",
                  marginBottom: "2rem",
               }}
            >
               <span
                  style={{
                     width: 6,
                     height: 6,
                     borderRadius: "50%",
                     background: "#10b981",
                     display: "block",
                     boxShadow: "0 0 8px #10b981",
                     animation: "pulse-glow 2s ease-in-out infinite",
                  }}
               />
               <span
                  style={{
                     fontFamily: "'Fira Code', monospace",
                     fontSize: "0.7rem",
                     letterSpacing: "0.15em",
                     color: "var(--accent-primary)",
                  }}
               >
                  Available for opportunities
               </span>
            </motion.div>

            {/* Headline */}
            <h1
               style={{
                  fontSize: "clamp(2.8rem, 8vw, 5.5rem)",
                  fontWeight: 900,
                  lineHeight: 1.05,
                  letterSpacing: "-0.04em",
                  marginTop: "1rem",
                  marginBottom: "-1rem",
                  fontFamily: "'Space Grotesk', sans-serif",
               }}
            >
               <TypewriterText text="Hi, I'm Joel" delay={0.5} />
               <br />
               <span className="gradient-text">
                  <TypewriterText text="Antony." delay={1.2} />
               </span>
            </h1>

            {/* Subtitle */}
            <motion.p
               initial={{ opacity: 0, y: 16 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 2.0, duration: 0.6 }}
               style={{
                  fontSize: "clamp(1rem, 3vw, 1.3rem)",
                  color: "var(--text-secondary)",
                  fontWeight: 400,
                  marginBottom: "2.5rem",
                  fontFamily: "'Space Grotesk', sans-serif",
                  letterSpacing: "0.01em",
               }}
            >
               Full Stack Developer&ensp;·&ensp;MCA Student&ensp;·&ensp;AI & Blockchain Enthusiast
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 2.3, duration: 0.6 }}
               style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
            >
               <button
                  onClick={scrollToProjects}
                  className="magnetic-btn"
                  style={{
                     padding: "0.875rem 2rem",
                     borderRadius: 999,
                     background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                     color: "#fff",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontWeight: 700,
                     fontSize: "0.9rem",
                     letterSpacing: "0.04em",
                     border: "none",
                     cursor: "pointer",
                     boxShadow: "0 8px 32px rgba(99,102,241,0.45), 0 0 0 0 rgba(99,102,241,0)",
                     transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.05)";
                     (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 12px 40px rgba(99,102,241,0.6)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                     (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 32px rgba(99,102,241,0.45)";
                  }}
               >
                  <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                     View Projects <ArrowRight size={16} />
                  </span>
               </button>

               <button
                  onClick={scrollToContact}
                  className="magnetic-btn"
                  style={{
                     padding: "0.875rem 2rem",
                     borderRadius: 999,
                     background: "transparent",
                     color: "var(--text-primary)",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontWeight: 700,
                     fontSize: "0.9rem",
                     letterSpacing: "0.04em",
                     border: "1.5px solid rgba(255,255,255,0.12)",
                     cursor: "pointer",
                     backdropFilter: "blur(10px)",
                     transition: "transform 0.2s ease, border-color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(99,102,241,0.5)";
                     (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.12)";
                     (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                  }}
               >
                  Contact Me
               </button>
            </motion.div>
         </div>

         {/* ─── Scroll indicator ─── */}
         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 0.8 }}
            style={{
               position: "absolute",
               bottom: "2rem",
               left: "50%",
               transform: "translateX(-50%)",
               display: "flex",
               flexDirection: "column",
               alignItems: "center",
               gap: "0.5rem",
               zIndex: 2,
            }}
         >
            <span
               style={{
                  fontFamily: "'Fira Code', monospace",
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
               }}
            >
               scroll
            </span>
            <motion.div
               animate={{ y: [0, 8, 0] }}
               transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
               style={{
                  width: 24,
                  height: 40,
                  borderRadius: 12,
                  border: "1.5px solid rgba(255,255,255,0.15)",
                  display: "flex",
                  justifyContent: "center",
                  paddingTop: 6,
               }}
            >
               <div
                  style={{
                     width: 3,
                     height: 8,
                     borderRadius: 999,
                     background: "var(--accent-cyan)",
                  }}
               />
            </motion.div>
         </motion.div>
      </section>
   );
}
