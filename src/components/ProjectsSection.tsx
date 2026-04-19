"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

import { ExternalLink } from "lucide-react";
import { Project, PROJECTS } from "@/data/projects";



function ProjectCard({ project, index }: { project: Project; index: number }) {
   const ref = useRef<HTMLDivElement>(null);
   const inView = useInView(ref, { once: true, margin: "-80px" });

   const Icon = project.icon;

   return (
      <motion.div
         ref={ref}
         initial={{ opacity: 0, y: 40 }}
         animate={inView ? { opacity: 1, y: 0 } : {}}
         transition={{ delay: index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
         className="project-card glass"
         style={{ padding: "2rem", display: "flex", flexDirection: "column" }}
      >
         {/* Gradient accent bar */}
         <div
            style={{
               height: 3,
               borderRadius: "0.5rem 0.5rem 0 0",
               background: project.gradient,
               marginBottom: "1.5rem",
               marginTop: "-2rem",
               marginLeft: "-2rem",
               marginRight: "-2rem",
               width: "calc(100% + 4rem)",
            }}
         />

         {/* Header */}
         <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem", minHeight: "3.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "48px", height: "48px", flexShrink: 0 }}>
               {typeof project.icon === "string" ? (
                  <img src={project.icon} alt={`${project.title} icon`} width={project.logoSize || 32} height={project.logoSize || 32} style={{ borderRadius: "0.5rem", objectFit: "contain" }} />
               ) : (
                  <Icon size={project.logoSize || 32} />
               )}
            </div>
            <div>
               <h3
                  style={{
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontSize: "1.05rem",
                     fontWeight: 700,
                     color: "var(--text-primary)",
                     lineHeight: 1.2,
                  }}
               >
                  {project.title}
               </h3>
            </div>
         </div>

         {/* Description */}
         <p
            style={{
               color: "var(--text-secondary)",
               fontSize: "0.875rem",
               lineHeight: 1.7,
               marginBottom: "1.25rem",
               minHeight: "5.5rem",
            }}
         >
            {project.description}
         </p>

         {/* Tech stack */}
         <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.5rem", minHeight: "3.5rem", alignContent: "flex-start" }}>
            {project.tech.map((t) => (
               <span
                  key={t}
                  style={{
                     fontFamily: "'Fira Code', monospace",
                     fontSize: "0.65rem",
                     padding: "0.25rem 0.6rem",
                     borderRadius: "0.375rem",
                     background: "rgba(99,102,241,0.1)",
                     border: "1px solid rgba(99,102,241,0.2)",
                     color: "var(--accent-primary)",
                     letterSpacing: "0.04em",
                  }}
               >
                  {t}
               </span>
            ))}
         </div>

         {/* Actions */}
         <div style={{ display: "flex", gap: "0.75rem", marginTop: "auto" }}>
            <a
               href={project.liveUrl}
               target="_blank"
               rel="noopener noreferrer"
               style={{
                  flex: 1,
                  padding: "0.6rem 1rem",
                  borderRadius: 999,
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "#fff",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.8rem",
                  textAlign: "center",
                  textDecoration: "none",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.4rem",
               }}
               onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(99,102,241,0.4)";
               }}
               onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "";
                  (e.currentTarget as HTMLElement).style.boxShadow = "";
               }}
            >
               Live Demo <ExternalLink size={14} />
            </a>
            <a
               href={project.githubUrl}
               target="_blank"
               rel="noopener noreferrer"
               style={{
                  flex: 1,
                  padding: "0.6rem 1rem",
                  borderRadius: 999,
                  background: "transparent",
                  color: "var(--text-secondary)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.8rem",
                  textAlign: "center",
                  textDecoration: "none",
                  border: "1.5px solid rgba(255,255,255,0.1)",
                  transition: "border-color 0.2s ease, color 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.4rem",
               }}
               onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(34,211,238,0.4)";
                  (e.currentTarget as HTMLElement).style.color = "var(--accent-cyan)";
               }}
               onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                  (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
               }}
            >
               View Project
            </a>
         </div>
      </motion.div>
   );
}

export default function ProjectsSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });

   return (
      <section id="projects" style={{ position: "relative" }}>
         <div
            style={{
               position: "absolute",
               top: 0,
               left: "50%",
               transform: "translateX(-50%)",
               width: "60%",
               height: 1,
               background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)",
            }}
         />
         <div className="section">
            <div ref={titleRef}>
               <motion.p
                  className="section-tag"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
               >
                  &gt; ls projects/
               </motion.p>
               <motion.h2
                  className="section-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 }}
               >
                  Things I've{" "}
                  <span className="gradient-text">Built</span>
               </motion.h2>
               <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}
                  style={{
                     color: "var(--text-secondary)",
                     marginTop: "0.75rem",
                     fontSize: "0.95rem",
                     maxWidth: 480,
                  }}
               >
                  Each project represents a real problem solved with thoughtful engineering.<br />
                  <span style={{ fontSize: "0.8rem", opacity: 0.6, fontStyle: "italic", display: "inline-block", marginTop: "0.4rem" }}>
                     *Note: It may take 1-2 minutes for the backend to load when viewing live sites.
                  </span>
               </motion.p>
            </div>

            <div
               style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  gap: "1.5rem",
                  marginTop: "3rem",
               }}
            >
               {PROJECTS.map((p, i) => (
                  <ProjectCard key={p.slug} project={p} index={i} />
               ))}
            </div>
         </div>
      </section>
   );
}
