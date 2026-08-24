"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, MapPin, Briefcase } from "lucide-react";

const STATS = [
   { label: "Projects Built", value: "5+" },
   { label: "Tech Stack", value: "12+" },
   { label: "Internships", value: "1" },
];

const CURRENTLY = [
   { icon: GraduationCap, text: "Graduated MCA", color: "var(--accent-primary)" },
   { icon: Briefcase, text: "Open to work", color: "var(--accent-teal)" },
   { icon: MapPin, text: "India", color: "var(--accent-secondary)" },
];

export default function AboutSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });

   return (
      <section id="about" style={{ position: "relative" }}>
         <div className="section-separator" />
         <div className="section">
            <div ref={titleRef}>
               <motion.p className="section-label" initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
                  about
               </motion.p>
               <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
                  Get to know <span className="gradient-text">me</span>
               </motion.h2>
            </div>

            <div
               style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(12, 1fr)",
                  gap: "1.25rem",
                  marginTop: "3rem",
               }}
               className="about-grid"
            >
               {/* Bio panel */}
               <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="panel"
                  style={{
                     gridColumn: "span 12",
                     borderRadius: "var(--radius-md)",
                     overflow: "hidden",
                  }}
               >
                  <div
                     style={{
                        padding: "0.75rem 1.25rem",
                        borderBottom: "1px solid var(--hairline)",
                        background: "var(--bg-secondary)",
                     }}
                     className="mono-label"
                  >
                     $ cat about.md
                  </div>
                  <div style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                     <p style={{ color: "var(--text-secondary)", lineHeight: 1.85, fontSize: "0.92rem" }}>
                        I&apos;m a <strong style={{ color: "var(--text-primary)" }}>Computer Applications graduate</strong>, passionate about building robust full-stack applications that solve real-world problems.
                     </p>
                     <p style={{ color: "var(--text-secondary)", lineHeight: 1.85, fontSize: "0.92rem" }}>
                        From <strong style={{ color: "var(--accent-teal)" }}>blockchain-powered DApps</strong> to{" "}
                        <strong style={{ color: "var(--accent-primary)" }}>AI-driven systems</strong>, I love exploring the edges of
                        technology. Internship experience at <strong style={{ color: "var(--text-primary)" }}>Xmigrate</strong>{" "}
                        sharpened my skills in real-world software delivery.
                     </p>
                     <p style={{ color: "var(--text-secondary)", lineHeight: 1.85, fontSize: "0.92rem" }}>
                        Currently open to exciting roles where I can contribute and grow.
                     </p>
                  </div>
               </motion.div>

               {/* Stats */}
               {STATS.map((stat, i) => (
                  <motion.div
                     key={stat.label}
                     initial={{ opacity: 0, y: 16 }}
                     animate={inView ? { opacity: 1, y: 0 } : {}}
                     transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                     className="panel panel-hover"
                     style={{
                        gridColumn: "span 4",
                        borderRadius: "var(--radius-md)",
                        padding: "1.5rem",
                        textAlign: "center",
                     }}
                  >
                     <div
                        style={{
                           fontFamily: "var(--font-display)",
                           fontSize: "2rem",
                           fontWeight: 800,
                           color: "var(--accent-primary)",
                        }}
                     >
                        {stat.value}
                     </div>
                     <div className="mono-label" style={{ marginTop: "0.35rem" }}>
                        {stat.label}
                     </div>
                  </motion.div>
               ))}

               {/* Currently strip */}
               <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="panel-subtle"
                  style={{
                     gridColumn: "span 12",
                     borderRadius: "var(--radius-md)",
                     padding: "1.1rem 1.75rem",
                     display: "flex",
                     gap: "2rem",
                     flexWrap: "wrap",
                     alignItems: "center",
                     justifyContent: "center",
                  }}
               >
                  {CURRENTLY.map((item) => {
                     const Icon = item.icon;
                     return (
                        <div key={item.text} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: item.color }}>
                           <Icon size={15} />
                           <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>{item.text}</span>
                        </div>
                     );
                  })}
               </motion.div>
            </div>
         </div>

         <style jsx>{`
   /* Prevent long text in stat cards from stretching grid tracks unevenly */
   .about-grid > :global(*) {
      min-width: 0;
   }

   @media (max-width: 768px) {
      .about-grid {
         gap: 0.5rem !important;
      }

      /* Keep Bio panel & Currently strip full-width */
      .about-grid > :global(:not(.panel-hover)) {
         grid-column: span 12 !important;
      }

      /* Keep the 3 stat blocks in 1 row (4 columns each in the 12-col grid) */
      .about-grid > :global(.panel-hover) {
         grid-column: span 4 !important;
         padding: 0.85rem 0.35rem !important;
      }

      /* Scale stat numbers down slightly for mobile */
      .about-grid > :global(.panel-hover) > div:first-child {
         font-size: 1.35rem !important;
      }

      /* Scale stat labels for small mobile viewports */
      .about-grid > :global(.panel-hover) .mono-label {
         font-size: 0.62rem !important;
         letter-spacing: 0 !important;
         word-break: break-word;
      }
   }
`}</style>
      </section>
   );
}