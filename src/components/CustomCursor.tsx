"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Replaces the system cursor with a small crosshair + coordinate readout.
 * Desktop / fine-pointer only — bails out silently on touch devices.
 */
export default function CustomCursor() {
   const dotRef = useRef<HTMLDivElement>(null);
   const [enabled, setEnabled] = useState(false);
   const [coords, setCoords] = useState({ x: 0, y: 0 });
   const [hovering, setHovering] = useState(false);

   useEffect(() => {
      const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      setEnabled(isFine);
      if (!isFine) return;

      document.body.classList.add("cursor-active");

      const onMove = (e: MouseEvent) => {
         setCoords({ x: e.clientX, y: e.clientY });
         if (dotRef.current) {
            dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
         }
         const target = e.target as HTMLElement;
         setHovering(!!target.closest("a, button, [role='button']"));
      };

      window.addEventListener("mousemove", onMove);
      return () => {
         window.removeEventListener("mousemove", onMove);
         document.body.classList.remove("cursor-active");
      };
   }, []);

   if (!enabled) return null;

   return (
      <div
         ref={dotRef}
         style={{
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 10000,
            pointerEvents: "none",
            willChange: "transform",
         }}
      >
         <div style={{ position: "relative", width: 0, height: 0 }}>
            {/* crosshair */}
            <div
               style={{
                  position: "absolute",
                  left: hovering ? -14 : -9,
                  top: -1,
                  width: hovering ? 28 : 18,
                  height: 1,
                  background: "var(--accent-primary)",
                  transition: "all 0.15s ease",
               }}
            />
            <div
               style={{
                  position: "absolute",
                  top: hovering ? -14 : -9,
                  left: -1,
                  height: hovering ? 28 : 18,
                  width: 1,
                  background: "var(--accent-primary)",
                  transition: "all 0.15s ease",
               }}
            />
            <div
               style={{
                  position: "absolute",
                  left: -1.5,
                  top: -1.5,
                  width: 3,
                  height: 3,
                  borderRadius: "50%",
                  background: "var(--accent-primary)",
               }}
            />
            {/* coordinate readout */}
            <div
               style={{
                  position: "absolute",
                  left: 16,
                  top: 12,
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  color: "var(--text-muted)",
                  whiteSpace: "nowrap",
                  opacity: hovering ? 0 : 0.7,
                  transition: "opacity 0.15s ease",
               }}
            >
               {String(coords.x).padStart(4, "0")}, {String(coords.y).padStart(4, "0")}
            </div>
         </div>
      </div>
   );
}