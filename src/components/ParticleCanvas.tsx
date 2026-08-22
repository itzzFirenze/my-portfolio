"use client";
import { useEffect, useRef } from "react";

interface Particle {
   x: number;
   y: number;
   vx: number;
   vy: number;
   radius: number;
   opacity: number;
   color: string;
}

// muted graphite dots with occasional amber/teal sparks — ambient texture,
// not a decorative "neural network" (kept sparse so it never competes with
// the ScrollTrace signature element)
const COLORS = ["#6b6862", "#6b6862", "#6b6862", "#ffb020", "#5eead4"];
const LINE_COLOR = "141, 138, 130"; // rgb components for faint hairline links

export default function ParticleCanvas() {
   const canvasRef = useRef<HTMLCanvasElement>(null);

   useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let particles: Particle[] = [];
      let animId: number;
      let mouse = { x: -999, y: -999 };

      const resize = () => {
         canvas.width = window.innerWidth;
         canvas.height = window.innerHeight;
      };

      const initParticles = () => {
         particles = [];
         const count = Math.min(38, Math.floor((window.innerWidth * window.innerHeight) / 32000));
         for (let i = 0; i < count; i++) {
            particles.push({
               x: Math.random() * canvas.width,
               y: Math.random() * canvas.height,
               vx: (Math.random() - 0.5) * 0.22,
               vy: (Math.random() - 0.5) * 0.22,
               radius: Math.random() * 1.2 + 0.4,
               opacity: Math.random() * 0.35 + 0.15,
               color: COLORS[Math.floor(Math.random() * COLORS.length)],
            });
         }
      };

      const draw = () => {
         ctx.clearRect(0, 0, canvas.width, canvas.height);

         particles.forEach((p) => {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
               const force = (100 - dist) / 900;
               p.vx += (dx / dist) * force;
               p.vy += (dy / dist) * force;
            }
            p.vx *= 0.99;
            p.vy *= 0.99;
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.opacity;
            ctx.fill();
            ctx.globalAlpha = 1;
         });

         particles.forEach((a, i) => {
            particles.slice(i + 1).forEach((b) => {
               const dx = a.x - b.x;
               const dy = a.y - b.y;
               const dist = Math.sqrt(dx * dx + dy * dy);
               if (dist < 110) {
                  ctx.beginPath();
                  ctx.moveTo(a.x, a.y);
                  ctx.lineTo(b.x, b.y);
                  ctx.strokeStyle = `rgba(${LINE_COLOR}, 1)`;
                  ctx.globalAlpha = (1 - dist / 110) * 0.08;
                  ctx.lineWidth = 0.5;
                  ctx.stroke();
                  ctx.globalAlpha = 1;
               }
            });
         });

         animId = requestAnimationFrame(draw);
      };

      const onMouseMove = (e: MouseEvent) => {
         mouse = { x: e.clientX, y: e.clientY };
      };
      const onResize = () => {
         resize();
         initParticles();
      };

      resize();
      initParticles();
      draw();
      window.addEventListener("resize", onResize);
      window.addEventListener("mousemove", onMouseMove);

      return () => {
         cancelAnimationFrame(animId);
         window.removeEventListener("resize", onResize);
         window.removeEventListener("mousemove", onMouseMove);
      };
   }, []);

   return <canvas ref={canvasRef} id="particle-canvas" aria-hidden="true" />;
}