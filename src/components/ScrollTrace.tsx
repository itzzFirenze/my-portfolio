"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const NODES = [
   { id: "hero", label: "hero" },
   { id: "about", label: "about" },
   { id: "projects", label: "projects" },
   { id: "experience", label: "experience" },
   { id: "skills", label: "skills" },
   { id: "contact", label: "contact" },
];

/**
 * A fixed vertical trace down the left edge that fills as you scroll,
 * with a node lighting up at each section — a literal "connecting the
 * layers" motif for a full-stack builder. Hidden below desktop widths
 * where it would just compete with content.
 */
export default function ScrollTrace() {
   const { scrollYProgress } = useScroll();
   const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.3 });
   const [active, setActive] = useState("hero");
   const [visible, setVisible] = useState(false);

   useEffect(() => {
      setVisible(window.innerWidth >= 1100);
      const onResize = () => setVisible(window.innerWidth >= 1100);
      window.addEventListener("resize", onResize);

      const ids = NODES.map((n) => n.id);
      const onScroll = () => {
         const y = window.scrollY + window.innerHeight * 0.3;
         let current = ids[0];
         for (const id of ids) {
            const el = document.getElementById(id);
            if (el && el.offsetTop <= y) current = id;
         }
         setActive(current);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => {
         window.removeEventListener("resize", onResize);
         window.removeEventListener("scroll", onScroll);
      };
   }, []);

   if (!visible) return null;

   return (
      <div
         style={{
            position: "fixed",
            left: "2.25rem",
            top: 0,
            bottom: 0,
            width: 1,
            zIndex: 500,
            pointerEvents: "none",
         }}
      >
         {/* base line */}
         <div style={{ position: "absolute", inset: 0, background: "var(--hairline)" }} />
         {/* filled progress */}
         <motion.div
            style={{
               position: "absolute",
               top: 0,
               left: 0,
               right: 0,
               background: "linear-gradient(180deg, var(--accent-primary), var(--accent-secondary))",
               transformOrigin: "top",
               scaleY: progress,
               height: "100%",
            }}
         />
         {/* nodes */}
         {NODES.map((node, i) => {
            const el = typeof document !== "undefined" ? document.getElementById(node.id) : null;
            const top = el ? el.offsetTop + Math.min(el.offsetHeight * 0.15, 80) : `${(i / NODES.length) * 100}%`;
            const isActive = active === node.id;
            return (
               <div
                  key={node.id}
                  style={{
                     position: "absolute",
                     left: 0,
                     top,
                     transform: "translate(-50%, 0)",
                     display: "flex",
                     alignItems: "center",
                     gap: "0.6rem",
                  }}
               >
                  <div
                     style={{
                        width: isActive ? 9 : 6,
                        height: isActive ? 9 : 6,
                        borderRadius: "50%",
                        background: isActive ? "var(--accent-primary)" : "var(--bg-primary)",
                        border: `1.5px solid ${isActive ? "var(--accent-primary)" : "var(--hairline-strong)"}`,
                        transition: "all 0.25s ease",
                        boxShadow: isActive ? "0 0 12px rgba(255,176,32,0.6)" : "none",
                     }}
                  />
                  <span
                     className="mono-label"
                     style={{
                        opacity: isActive ? 1 : 0,
                        color: isActive ? "var(--accent-primary)" : "var(--text-muted)",
                        transition: "opacity 0.25s ease",
                        transform: "translateY(-1px)",
                     }}
                  >
                     {node.label}
                  </span>
               </div>
            );
         })}
      </div>
   );
}