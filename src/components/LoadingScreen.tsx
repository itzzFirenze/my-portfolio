"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
   const [visible, setVisible] = useState(true);
   const [progress, setProgress] = useState(0);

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
      if (progress >= 100) {
         setTimeout(() => {
            setVisible(false);
            document.body.style.overflow = "";
            window.scrollTo(0, 0);
            onComplete();
         }, 500);
      }
   }, [progress, onComplete]);

   return (
      <AnimatePresence>
         {visible && (
            <motion.div
               id="loading-screen"
               initial={{ opacity: 1 }}
               exit={{ opacity: 0, scale: 1.05 }}
               transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
               {/* Frosted glass backdrop circle */}
               <div
                  style={{
                     position: "relative",
                     width: 100,
                     height: 100,
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                  }}
               >
                  {/* Outer spinning ring */}
                  <svg
                     width="100"
                     height="100"
                     style={{
                        position: "absolute",
                        animation: "spin-slow 3s linear infinite",
                     }}
                  >
                     <circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        stroke="url(#loadGrad)"
                        strokeWidth="1.5"
                        strokeDasharray="4 8"
                     />
                     <defs>
                        <linearGradient id="loadGrad" x1="0" y1="0" x2="1" y2="1">
                           <stop offset="0%" stopColor="#8b5cf6" />
                           <stop offset="100%" stopColor="#2dd4bf" />
                        </linearGradient>
                     </defs>
                  </svg>

                  {/* Monogram */}
                  <span
                     className="gradient-text"
                     style={{
                        fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                        fontSize: "2rem",
                        fontWeight: 800,
                        letterSpacing: "-0.04em",
                     }}
                  >
                     JA
                  </span>
               </div>

               {/* Progress bar — gradient line sweep */}
               <div
                  style={{
                     width: 200,
                     height: 2,
                     background: "rgba(255, 255, 255, 0.06)",
                     borderRadius: 999,
                     overflow: "hidden",
                     position: "relative",
                  }}
               >
                  <motion.div
                     style={{
                        height: "100%",
                        borderRadius: 999,
                        background: "linear-gradient(90deg, var(--accent-primary), var(--accent-teal))",
                        boxShadow: "0 0 12px rgba(139, 92, 246, 0.4)",
                     }}
                     animate={{ width: `${Math.min(progress, 100)}%` }}
                     transition={{ duration: 0.15, ease: "linear" }}
                  />
               </div>

               <p
                  style={{
                     fontFamily: "'Fira Code', monospace",
                     fontSize: "0.68rem",
                     letterSpacing: "0.15em",
                     color: "var(--text-muted)",
                  }}
               >
                  Loading...
               </p>
            </motion.div>
         )}
      </AnimatePresence>
   );
}
