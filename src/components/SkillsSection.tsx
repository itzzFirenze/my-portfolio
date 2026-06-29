"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SKILL_ROWS = [
   // Row 1 — Frontend (scrolls left)
   [
      { name: "JavaScript", icon: "/logo/logo-js.svg", color: "#f7df1e" },
      { name: "TypeScript", icon: "/logo/logo-ts.svg", color: "#3178c6" },
      { name: "React", icon: "/logo/logo-react.svg", color: "#61dafb" },
      { name: "Next.js", icon: "/logo/logo-nextjs.svg", color: "#ffffff" },
      { name: "HTML5", icon: "/logo/logo-html5.svg", color: "#e34f26" },
      { name: "Tailwind CSS", icon: "/logo/logo-tailwindcss.svg", color: "#38bdf8" },
   ],
   // Row 2 — Backend + DB (scrolls right)
   [
      { name: "Node.js", icon: "/logo/logo-nodejs.svg", color: "#68a063" },
      { name: "Express.js", icon: "/logo/logo-expressjs.svg", color: "#ffffff" },
      { name: "PHP", icon: "/logo/logo-php.svg", color: "#777bb4" },
      { name: "Python", icon: "/logo/logo-python.svg", color: "#3776ab" },
      { name: "MongoDB", icon: "/logo/logo-mongodb.svg", color: "#4db33d" },
      { name: "MySQL", icon: "/logo/logo-mysql.svg", color: "#4479a1" },
   ],
   // Row 3 — Tools & Misc (scrolls left)
   [
      { name: "Git", icon: "/logo/logo-github.svg", color: "#f05032" },
      { name: "REST APIs", icon: null, color: "#8b5cf6" },
      { name: "JWT Auth", icon: null, color: "#f59e0b" },
      { name: "Blockchain", icon: null, color: "#f59e0b" },
      { name: "Web3.js", icon: null, color: "#61dafb" },
      { name: "AI / ML", icon: null, color: "#ec4899" },
   ],
];

function SkillPill({
   name,
   icon,
   color,
}: {
   name: string;
   icon: string | null;
   color: string;
}) {
   return (
      <div
         className="glass"
         style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.55rem",
            padding: "0.55rem 1.1rem",
            borderRadius: 999,
            cursor: "default",
            borderColor: `${color}25`,
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            flexShrink: 0,
         }}
         onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "scale(1.08) translateY(-3px)";
            (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${color}20`;
         }}
         onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "";
            (e.currentTarget as HTMLElement).style.boxShadow = "";
         }}
      >
         {icon && (
            <img src={icon} alt={name} width={18} height={18} style={{ flexShrink: 0 }} />
         )}
         {!icon && (
            <span style={{ width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
               <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}60` }} />
            </span>
         )}
         <span
            style={{
               fontFamily: "'Space Grotesk', sans-serif",
               fontSize: "0.82rem",
               fontWeight: 500,
               color: "var(--text-primary)",
               whiteSpace: "nowrap",
            }}
         >
            {name}
         </span>
      </div>
   );
}

function MarqueeRow({
   skills,
   direction,
   speed = 40,
}: {
   skills: typeof SKILL_ROWS[0];
   direction: "left" | "right";
   speed?: number;
}) {
   // Duplicate skills for seamless loop
   const doubled = [...skills, ...skills];

   return (
      <div
         className={direction === "left" ? "marquee-left" : "marquee-right"}
         style={{
            overflow: "hidden",
            maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            padding: "0.5rem 0",
         }}
      >
         <div
            className="marquee-track"
            style={{
               animationDuration: `${speed}s`,
            }}
         >
            {doubled.map((skill, i) => (
               <SkillPill key={`${skill.name}-${i}`} {...skill} />
            ))}
         </div>
      </div>
   );
}

export default function SkillsSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });

   return (
      <section id="skills" style={{ position: "relative" }}>
         <div className="section-separator" />

         <div className="section">
            <div ref={titleRef} style={{ marginBottom: "3rem" }}>
               <motion.p
                  className="section-label"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
               >
                  Skills
               </motion.p>
               <motion.h2
                  className="section-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 }}
               >
                  Tech <span className="gradient-text">Arsenal</span>
               </motion.h2>
               <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}
                  style={{
                     color: "var(--text-secondary)",
                     marginTop: "0.75rem",
                     fontSize: "0.92rem",
                     maxWidth: 450,
                  }}
               >
                  Technologies I work with daily, always expanding my toolkit.
               </motion.p>
            </div>

            {/* Row labels + marquees */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
               {/* Frontend Row */}
               <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.25, duration: 0.5 }}
               >
                  <div
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.62rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--accent-primary)",
                        marginBottom: "0.5rem",
                        marginLeft: "0.5rem",
                     }}
                  >
                     Frontend
                  </div>
                  <MarqueeRow skills={SKILL_ROWS[0]} direction="left" speed={35} />
               </motion.div>

               {/* Backend Row */}
               <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.35, duration: 0.5 }}
               >
                  <div
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.62rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--accent-teal)",
                        marginBottom: "0.5rem",
                        marginLeft: "0.5rem",
                     }}
                  >
                     Backend & Database
                  </div>
                  <MarqueeRow skills={SKILL_ROWS[1]} direction="right" speed={42} />
               </motion.div>

               {/* Tools Row */}
               <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.45, duration: 0.5 }}
               >
                  <div
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.62rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--accent-warm)",
                        marginBottom: "0.5rem",
                        marginLeft: "0.5rem",
                     }}
                  >
                     Tools & Specialties
                  </div>
                  <MarqueeRow skills={SKILL_ROWS[2]} direction="left" speed={38} />
               </motion.div>
            </div>
         </div>
      </section>
   );
}
