"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
   "mounting filesystem",
   "resolving dependencies",
   "compiling components",
   "warming up gpu",
   "ready",
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
   const [visible, setVisible] = useState(true);
   const [progress, setProgress] = useState(0);
   const [lineIndex, setLineIndex] = useState(0);
   const completedRef = useRef(false);

   useEffect(() => {
      document.body.style.overflow = "hidden";
      const interval = setInterval(() => {
         setProgress((p) => {
            if (p >= 100) {
               clearInterval(interval);
               return 100;
            }
            return p + Math.random() * 8 + 2;
         });
      }, 60);
      return () => clearInterval(interval);
   }, []);

   useEffect(() => {
      const step = Math.min(BOOT_LINES.length - 1, Math.floor((progress / 100) * BOOT_LINES.length));
      setLineIndex(step);
   }, [progress]);

   useEffect(() => {
      if (progress >= 100 && !completedRef.current) {
         completedRef.current = true;
         setTimeout(() => {
            setVisible(false);
            document.body.style.overflow = "";
            window.scrollTo(0, 0);
            onComplete();
         }, 450);
      }
   }, [progress, onComplete]);

   return (
      <AnimatePresence>
         {visible && (
            <motion.div
               id="loading-screen"
               initial={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
               style={{
                  position: "fixed",
                  inset: 0,
                  zIndex: 9998,
                  background: "var(--bg-primary)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1.5rem",
               }}
               className="grid-bg"
            >
               <div className="bracketed" style={{ padding: "1.75rem 2.5rem" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                     JA<span className="accent-text">.</span>
                  </span>
               </div>

               <div style={{ width: 220, height: 2, background: "var(--hairline)", overflow: "hidden" }}>
                  <motion.div
                     style={{ height: "100%", background: "var(--accent-primary)", boxShadow: "0 0 8px rgba(255,176,32,0.6)" }}
                     animate={{ width: `${Math.min(progress, 100)}%` }}
                     transition={{ duration: 0.15, ease: "linear" }}
                  />
               </div>

               <div style={{ height: "1.2rem", display: "flex", alignItems: "center" }}>
                  <AnimatePresence mode="wait">
                     <motion.span
                        key={BOOT_LINES[lineIndex]}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="mono-label"
                     >
                        $ {BOOT_LINES[lineIndex]}
                        <span style={{ color: "var(--text-muted)" }}> · {Math.min(100, Math.round(progress))}%</span>
                     </motion.span>
                  </AnimatePresence>
               </div>
            </motion.div>
         )}
      </AnimatePresence>
   );
}