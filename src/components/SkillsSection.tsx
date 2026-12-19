"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const SKILL_ROWS = [
   [
      { name: "JavaScript", icon: "/logo/logo-js.svg", color: "#ffb020" },
      { name: "TypeScript", icon: "/logo/logo-ts.svg", color: "#5eead4" },
      { name: "React", icon: "/logo/logo-react.svg", color: "#5eead4" },
      { name: "Next.js", icon: "/logo/logo-nextjs.svg", color: "#edebe6" },
      { name: "HTML5", icon: "/logo/logo-html5.svg", color: "#ff8a3d" },
      { name: "Tailwind CSS", icon: "/logo/logo-tailwindcss.svg", color: "#5eead4" },
   ],
   [
      { name: "Node.js", icon: "/logo/logo-nodejs.svg", color: "#ffb020" },
      { name: "Express.js", icon: "/logo/logo-expressjs.svg", color: "#edebe6" },
      { name: "PHP", icon: "/logo/logo-php.svg", color: "#a8a29b" },
      { name: "Python", icon: "/logo/logo-python.svg", color: "#5eead4" },
      { name: "MongoDB", icon: "/logo/logo-mongodb.svg", color: "#ffb020" },
      { name: "MySQL", icon: "/logo/logo-mysql.svg", color: "#5eead4" },
      { name: "Java", icon: null, color: "#ff8a3d" },
      { name: "Spring Boot", icon: null, color: "#5eead4" },
      { name: "PostgreSQL", icon: null, color: "#5eead4" },
   ],
   [
      { name: "Git", icon: "/logo/logo-github.svg", color: "#ff8a3d" },
      { name: "REST APIs", icon: null, color: "#ffb020" },
      { name: "JWT Auth", icon: null, color: "#ff8a3d" },
      { name: "Blockchain", icon: null, color: "#ffb020" },
      { name: "Web3.js", icon: null, color: "#5eead4" },
      { name: "AI / ML", icon: null, color: "#ff8a3d" },
   ],
];

function SkillPill({ name, icon, color }: { name: string; icon: string | null; color: string }) {
   return (
      <div
         className="panel panel-hover"
         style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.55rem",
            padding: "0.5rem 1rem",
            borderRadius: "var(--radius-sm)",
            flexShrink: 0,
         }}
      >
         {icon ? (
            <img src={icon} alt={name} width={16} height={16} style={{ flexShrink: 0 }} />
         ) : (
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}80`, flexShrink: 0 }} />
         )}
         <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-primary)", whiteSpace: "nowrap" }}>
            {name}
         </span>
      </div>
   );
}

/** One "unit" = the skill list repeated enough times to be wider than the viewport. */
function SkillSet({ skills, repeat, tagPrefix }: { skills: typeof SKILL_ROWS[0]; repeat: number; tagPrefix: string }) {
   const items = Array.from({ length: repeat }, () => skills).flat();
   return (
      <div style={{ display: "flex", gap: "0.6rem", flexShrink: 0 }}>
         {items.map((skill, i) => (
            <SkillPill key={`${tagPrefix}-${skill.name}-${i}`} {...skill} />
         ))}
      </div>
   );
}

function MarqueeRow({ skills, direction, pxPerSecond = 40 }: { skills: typeof SKILL_ROWS[0]; direction: "left" | "right"; pxPerSecond?: number }) {
   const viewportRef = useRef<HTMLDivElement>(null);
   const trackRef = useRef<HTMLDivElement>(null);
   const copyARef = useRef<HTMLDivElement>(null);
   const copyBRef = useRef<HTMLDivElement>(null);

   const [repeat, setRepeat] = useState(1);
   const [distance, setDistance] = useState<number | null>(null);

   // Step 1: keep bumping `repeat` until one copy is wider than the viewport,
   // so there's never a point mid-scroll where content runs out.
   useLayoutEffect(() => {
      const viewport = viewportRef.current;
      const copyA = copyARef.current;
      if (!viewport || !copyA) return;

      const viewportWidth = viewport.getBoundingClientRect().width;
      const copyWidth = copyA.getBoundingClientRect().width;

      if (copyWidth < viewportWidth && repeat < 20) {
         setRepeat(r => r + 1);
      }
   }, [repeat, skills]);

   // Step 2: once sized correctly, measure the real gap between copy A and
   // copy B's start — this is the exact loop distance, immune to gap/margin math.
   useEffect(() => {
      const track = trackRef.current;
      const copyA = copyARef.current;
      const copyB = copyBRef.current;
      const viewport = viewportRef.current;
      if (!track || !copyA || !copyB || !viewport) return;

      const measure = () => {
         const viewportWidth = viewport.getBoundingClientRect().width;
         const copyWidth = copyA.getBoundingClientRect().width;
         // If a resize made it too narrow again, bump repeat and bail; the
         // layout effect above will re-run and eventually settle.
         if (copyWidth < viewportWidth && repeat < 20) {
            setRepeat(r => r + 1);
            return;
         }
         setDistance(copyB.offsetLeft - copyA.offsetLeft);
      };

      measure();

      const ro = new ResizeObserver(measure);
      ro.observe(viewport);
      ro.observe(track);
      const imgs = track.querySelectorAll("img");
      imgs.forEach(img => img.addEventListener("load", measure));

      return () => {
         ro.disconnect();
         imgs.forEach(img => img.removeEventListener("load", measure));
      };
   }, [repeat, skills]);

   const duration = distance ? distance / pxPerSecond : undefined;

   return (
      <div
         ref={viewportRef}
         className={direction === "left" ? "marquee-left" : "marquee-right"}
         style={{
            overflow: "hidden",
            maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            padding: "0.4rem 0",
            ...(distance !== null ? ({ "--marquee-distance": `${distance}px` } as React.CSSProperties) : {}),
         }}
      >
         <div
            ref={trackRef}
            className="marquee-track"
            style={{
               animationDuration: duration ? `${duration}s` : undefined,
               // keep hidden until we've measured, so there's no flash of a
               // too-short, not-yet-repeated track before JS settles it
               visibility: distance !== null ? "visible" : "hidden",
            }}
         >
            <div ref={copyARef}>
               <SkillSet skills={skills} repeat={repeat} tagPrefix="a" />
            </div>
            <div ref={copyBRef}>
               <SkillSet skills={skills} repeat={repeat} tagPrefix="b" />
            </div>
         </div>
      </div>
   );
}

export default function SkillsSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });

   const ROW_META = [
      { label: "frontend", color: "var(--accent-primary)" },
      { label: "backend & database", color: "var(--accent-teal)" },
      { label: "tools & specialties", color: "var(--accent-secondary)" },
   ];

   return (
      <section id="skills" style={{ position: "relative" }}>
         <div className="section-separator" />
         <div className="section">
            <div ref={titleRef} style={{ marginBottom: "3rem" }}>
               <motion.p className="section-label" initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
                  skills
               </motion.p>
               <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
                  Tech <span className="gradient-text">arsenal</span>
               </motion.h2>
               <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}
                  style={{ color: "var(--text-secondary)", marginTop: "0.75rem", fontSize: "0.92rem", maxWidth: 450 }}
               >
                  Technologies I work with daily, always expanding my toolkit.
               </motion.p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
               {SKILL_ROWS.map((row, i) => (
                  <motion.div
                     key={ROW_META[i].label}
                     initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                     animate={inView ? { opacity: 1, x: 0 } : {}}
                     transition={{ delay: 0.25 + i * 0.1, duration: 0.5 }}
                  >
                     <div
                        className="mono-label"
                        style={{ color: ROW_META[i].color, marginBottom: "0.5rem", marginLeft: "0.5rem", textTransform: "uppercase" }}
                     >
                        {ROW_META[i].label}
                     </div>
                     <MarqueeRow skills={row} direction={i % 2 === 0 ? "left" : "right"} pxPerSecond={45} />
                  </motion.div>
               ))}
            </div>
         </div>
      </section>
   );
}