"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Full-screen loading animation shown on first visit
export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Lock scroll during loading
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
      }, 400);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Animated JA monogram */}
          <div className="relative flex items-center justify-center" style={{ width: 100, height: 100 }}>
            {/* Outer spinning ring */}
            <svg
              className="absolute"
              width="100"
              height="100"
              style={{ animation: "spin-slow 3s linear infinite" }}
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
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
            {/* Monogram */}
            <span
              className="gradient-text"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "2rem",
                fontWeight: 800,
                letterSpacing: "-0.04em",
              }}
            >
              JA
            </span>
          </div>

          {/* Progress bar */}
          <div
            style={{
              width: 180,
              height: 2,
              background: "rgba(255,255,255,0.08)",
              borderRadius: 999,
              overflow: "hidden",
            }}
          >
            <motion.div
              style={{
                height: "100%",
                borderRadius: 999,
                background: "linear-gradient(90deg, #6366f1, #22d3ee)",
              }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.1, ease: "linear" }}
            />
          </div>

          <p
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              color: "var(--text-muted)",
            }}
          >
            Initializing…
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
