"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const ROLES = ["Full Stack Developer", "MERN Specialist", "Web3 Explorer", "AI Enthusiast"];

function TerminalRoleTyper() {
   const [roleIndex, setRoleIndex] = useState(0);
   const [text, setText] = useState("");
   const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

   useEffect(() => {
      const current = ROLES[roleIndex];
      let timeout: ReturnType<typeof setTimeout>;

      if (phase === "typing") {
         if (text.length < current.length) {
            timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 45);
         } else {
            timeout = setTimeout(() => setPhase("pausing"), 1400);
         }
      } else if (phase === "pausing") {
         timeout = setTimeout(() => setPhase("deleting"), 300);
      } else {
         if (text.length > 0) {
            timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), 25);
         } else {
            setRoleIndex((i) => (i + 1) % ROLES.length);
            setPhase("typing");
         }
      }
      return () => clearTimeout(timeout);
   }, [text, phase, roleIndex]);

   return (
      <span style={{ display: "inline-flex", alignItems: "center" }}>
         <span className="accent-text">{text}</span>
         <motion.span
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
            style={{
               display: "inline-block",
               width: "0.55em",
               height: "1.1em",
               background: "var(--accent-primary)",
               marginLeft: "0.15em",
               transform: "translateY(0.12em)",
            }}
         />
      </span>
   );
}

// FIX: letters are now grouped per word so the browser can only wrap
// between words, never in the middle of one. Each word is its own
// inline-block "unit"; spaces are separate, breakable units.
function RevealText({ text, delay = 0 }: { text: string; delay?: number }) {
   const words = text.split(" ");
   let globalIndex = 0;

   return (
      <span aria-label={text}>
         {words.map((word, wi) => {
            const wordSpans = word.split("").map((ch) => {
               const i = globalIndex++;
               return (
                  <motion.span
                     key={i}
                     initial={{ opacity: 0, y: 24 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: delay + i * 0.03, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                     style={{ display: "inline-block" }}
                  >
                     {ch}
                  </motion.span>
               );
            });
            const spaceIndex = globalIndex++;
            return (
               <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                  {wordSpans}
                  {wi < words.length - 1 && (
                     <motion.span
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: delay + spaceIndex * 0.03, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        style={{ display: "inline-block", whiteSpace: "pre" }}
                     >
                        {" "}
                     </motion.span>
                  )}
               </span>
            );
         })}
      </span>
   );
}

export default function HeroSection() {
   const scrollToProjects = () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
   const scrollToContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

   return (
      <section
         id="hero"
         className="grid-bg"
         style={{
            position: "relative",
            minHeight: "100svh",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
            padding: "0 clamp(1.5rem, 5vw, 4rem)",
            paddingLeft: "clamp(1.5rem, 5vw, 6rem)",
         }}
      >
         {/* corner coordinate ticks — hidden on mobile, they only add clutter
             and the long first string has no width constraint, which was
             causing horizontal overflow on narrow viewports */}
         <div className="mono-label hero-corner hero-corner-top">
            37.2°N &nbsp;&nbsp;— coordinates redacted, portfolio only
         </div>
         <div className="mono-label hero-corner hero-corner-bottom">
            build/2026.08 · status: <span style={{ color: "var(--accent-teal)" }}>online</span>
         </div>

         <div style={{ position: "relative", zIndex: 2, maxWidth: 760, width: "100%" }}>
            <motion.div
               initial={{ opacity: 0, y: -8 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3, duration: 0.5 }}
               className="mono-label"
               style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "2rem" }}
            >
               <span
                  style={{
                     width: 6,
                     height: 6,
                     borderRadius: "50%",
                     background: "var(--accent-teal)",
                     animation: "status-pulse 2s ease-in-out infinite",
                     flexShrink: 0,
                  }}
               />
               <span style={{ color: "var(--accent-teal)", textTransform: "uppercase" }}>available for opportunities</span>
            </motion.div>

            <h1
               style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 10vw, 5rem)",
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  marginBottom: "0.75rem",
                  textTransform: "uppercase",
               }}
            >
               <RevealText text="Joel Antony" delay={0.5} />
            </h1>

            <motion.p
               initial={{ opacity: 0, y: 12 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.2, duration: 0.5 }}
               style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "clamp(0.9rem, 3.2vw, 1.15rem)",
                  color: "var(--text-secondary)",
                  marginBottom: "2.5rem",
               }}
            >
               <span style={{ color: "var(--text-muted)" }}>$ whoami &nbsp;→&nbsp;</span>
               <TerminalRoleTyper />
            </motion.p>

            <motion.div
               initial={{ opacity: 0, y: 16 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.5, duration: 0.5 }}
               style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
            >
               <button onClick={scrollToProjects} className="btn-solid">
                  View projects <ArrowRight size={15} />
               </button>
               <button onClick={scrollToContact} className="btn-ghost">
                  Contact me
               </button>
            </motion.div>
         </div>

         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            style={{
               position: "absolute",
               bottom: "1.25rem",
               left: "50%",
               transform: "translateX(-50%)",
               display: "flex",
               flexDirection: "column",
               alignItems: "center",
               gap: "0.4rem",
            }}
         >
            <span className="mono-label">scroll</span>
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
               <ChevronDown size={16} style={{ color: "var(--text-muted)" }} />
            </motion.div>
         </motion.div>

         <style jsx>{`
            .hero-corner {
               position: absolute;
               max-width: min(40vw, 320px);
               text-align: right;
               line-height: 1.4;
            }
            .hero-corner-top {
               top: 70px;
               right: 24px;
            }
            .hero-corner-bottom {
               bottom: 24px;
               right: 24px;
            }
            @media (max-width: 640px) {
               .hero-corner {
                  display: none;
               }
            }
         `}</style>
      </section>
   );
}