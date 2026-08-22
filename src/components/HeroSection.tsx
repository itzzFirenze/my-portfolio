"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const ROLES = ["Full Stack Developer", "MERN Specialist", "Web3 Explorer", "AI Enthusiast"];

/**
 * Types a role out character by character like a shell command,
 * pauses, then deletes and moves to the next — replaces the soft
 * fade-in-fade-out rotator.
 */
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

function RevealText({ text, delay = 0 }: { text: string; delay?: number }) {
   return (
      <span aria-label={text}>
         {text.split("").map((ch, i) => (
            <motion.span
               key={i}
               initial={{ opacity: 0, y: 24 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: delay + i * 0.03, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
               style={{ display: "inline-block", whiteSpace: ch === " " ? "pre" : undefined }}
            >
               {ch}
            </motion.span>
         ))}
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
         {/* corner coordinate ticks — replaces the mesh gradient orb */}
         <div className="mono-label" style={{ position: "absolute", top: 70, right: 24 }}>
            37.2°N &nbsp;&nbsp;— coordinates redacted, portfolio only
         </div>
         <div className="mono-label" style={{ position: "absolute", bottom: 24, right: 24 }}>
            build/2026.08 · status: <span style={{ color: "var(--accent-teal)" }}>online</span>
         </div>

         <div style={{ position: "relative", zIndex: 2, maxWidth: 760, width: "100%" }}>
            {/* status badge — file-path style, not a pill */}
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
                  }}
               />
               <span style={{ color: "var(--accent-teal)", textTransform: "uppercase" }}>available for opportunities</span>
            </motion.div>

            {/* Headline */}
            <h1
               style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.75rem, 7vw, 5rem)",
                  fontWeight: 800,
                  lineHeight: 1.02,
                  letterSpacing: "-0.03em",
                  marginBottom: "0.75rem",
                  textTransform: "uppercase",
               }}
            >
               <RevealText text="Joel Antony" delay={0.5} />
            </h1>

            {/* Terminal prompt line */}
            <motion.p
               initial={{ opacity: 0, y: 12 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.2, duration: 0.5 }}
               style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "clamp(0.95rem, 2.2vw, 1.15rem)",
                  color: "var(--text-secondary)",
                  marginBottom: "2.5rem",
               }}
            >
               <span style={{ color: "var(--text-muted)" }}>$ whoami &nbsp;→&nbsp;</span>
               <TerminalRoleTyper />
            </motion.p>

            {/* CTA */}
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
               bottom: "2rem",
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
      </section>
   );
}