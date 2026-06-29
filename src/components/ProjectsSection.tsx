"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, GitBranch, ChevronRight } from "lucide-react";
import { Project, PROJECTS } from "@/data/projects";

function FeaturedProjectCard({ project }: { project: Project }) {
   const ref = useRef<HTMLDivElement>(null);
   const inView = useInView(ref, { once: true, margin: "-80px" });

   return (
      <motion.div
         ref={ref}
         initial={{ opacity: 0, y: 40 }}
         animate={inView ? { opacity: 1, y: 0 } : {}}
         transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
         className="glass gradient-border"
         style={{
            borderRadius: "1.75rem",
            padding: "2.5rem",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2.5rem",
            alignItems: "center",
            transition: "transform 0.4s ease",
         }}
         onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
         }}
         onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "";
         }}
      >
         {/* Left — text content */}
         <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
               <div
                  style={{
                     width: 52,
                     height: 52,
                     borderRadius: "1rem",
                     background: project.gradient,
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                     boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
                     flexShrink: 0,
                     overflow: "hidden",
                  }}
               >
                  {typeof project.icon === "string" ? (
                     <img src={project.icon} alt="" width={project.logoSize || 32} height={project.logoSize || 32} style={{ objectFit: "contain" }} />
                  ) : null}
               </div>
               <div>
                  <span
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.6rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--accent-warm)",
                     }}
                  >
                     Featured Project
                  </span>
                  <h3
                     style={{
                        fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                        fontSize: "1.35rem",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                        lineHeight: 1.2,
                     }}
                  >
                     {project.title}
                  </h3>
               </div>
            </div>

            <p
               style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.9rem",
                  lineHeight: 1.75,
               }}
            >
               {project.longDescription}
            </p>

            {/* Tech stack */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
               {project.tech.map((t) => (
                  <span
                     key={t}
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.62rem",
                        padding: "0.25rem 0.6rem",
                        borderRadius: "0.375rem",
                        background: "rgba(139, 92, 246, 0.1)",
                        border: "1px solid rgba(139, 92, 246, 0.2)",
                        color: "var(--accent-primary)",
                        letterSpacing: "0.04em",
                     }}
                  >
                     {t}
                  </span>
               ))}
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
               <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                     padding: "0.65rem 1.5rem",
                     borderRadius: 999,
                     background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                     color: "#fff",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontWeight: 600,
                     fontSize: "0.8rem",
                     textDecoration: "none",
                     display: "inline-flex",
                     alignItems: "center",
                     gap: "0.4rem",
                     boxShadow: "0 6px 20px rgba(139, 92, 246, 0.3)",
                     transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                     (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 28px rgba(139, 92, 246, 0.45)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLElement).style.transform = "";
                     (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(139, 92, 246, 0.3)";
                  }}
               >
                  Live Demo <ExternalLink size={14} />
               </a>
               <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                     padding: "0.65rem 1.5rem",
                     borderRadius: 999,
                     background: "transparent",
                     color: "var(--text-secondary)",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontWeight: 600,
                     fontSize: "0.8rem",
                     textDecoration: "none",
                     border: "1.5px solid rgba(255, 255, 255, 0.1)",
                     display: "inline-flex",
                     alignItems: "center",
                     gap: "0.4rem",
                     transition: "border-color 0.2s ease, color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.4)";
                     (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLElement).style.borderColor = "rgba(255, 255, 255, 0.1)";
                     (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                  }}
               >
                  <GitBranch size={14} /> Source
               </a>
            </div>
         </div>

         {/* Right — features list */}
         <div
            className="glass-subtle"
            style={{
               borderRadius: "1.25rem",
               padding: "1.75rem",
               display: "flex",
               flexDirection: "column",
               gap: "0.75rem",
            }}
         >
            <h4
               style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--accent-teal)",
                  marginBottom: "0.25rem",
               }}
            >
               Key Features
            </h4>
            {project.features.map((f, i) => (
               <div
                  key={i}
                  style={{
                     display: "flex",
                     alignItems: "center",
                     gap: "0.6rem",
                     padding: "0.6rem 0.8rem",
                     borderRadius: "0.6rem",
                     background: "rgba(255, 255, 255, 0.025)",
                     border: "1px solid rgba(255, 255, 255, 0.04)",
                  }}
               >
                  <ChevronRight size={12} style={{ color: "var(--accent-primary)", flexShrink: 0 }} />
                  <span
                     style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "0.82rem",
                        color: "var(--text-secondary)",
                     }}
                  >
                     {f}
                  </span>
               </div>
            ))}
         </div>

         {/* Responsive override */}
         <style jsx>{`
            @media (max-width: 768px) {
               div[style*="grid-template-columns: 1fr 1fr"] {
                  grid-template-columns: 1fr !important;
               }
            }
         `}</style>
      </motion.div>
   );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
   const ref = useRef<HTMLDivElement>(null);
   const inView = useInView(ref, { once: true, margin: "-80px" });
   const [isHovered, setIsHovered] = useState(false);

   return (
      <motion.div
         ref={ref}
         initial={{ opacity: 0, y: 40 }}
         animate={inView ? { opacity: 1, y: 0 } : {}}
         transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
         className="glass gradient-border"
         style={{
            borderRadius: "1.5rem",
            overflow: "hidden",
            transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.4s ease",
            cursor: "default",
         }}
         onMouseEnter={(e) => {
            setIsHovered(true);
            (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
            (e.currentTarget as HTMLElement).style.boxShadow = "0 24px 48px rgba(0, 0, 0, 0.4), 0 0 30px rgba(139, 92, 246, 0.1)";
         }}
         onMouseLeave={(e) => {
            setIsHovered(false);
            (e.currentTarget as HTMLElement).style.transform = "";
            (e.currentTarget as HTMLElement).style.boxShadow = "";
         }}
      >
         {/* Gradient accent line */}
         <div
            style={{
               height: 3,
               background: project.gradient,
            }}
         />

         <div style={{ padding: "1.75rem", display: "flex", flexDirection: "column" }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
               <div
                  style={{
                     width: 44,
                     height: 44,
                     borderRadius: "0.75rem",
                     background: "rgba(255, 255, 255, 0.04)",
                     border: "1px solid rgba(255, 255, 255, 0.06)",
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                     flexShrink: 0,
                     overflow: "hidden",
                  }}
               >
                  {typeof project.icon === "string" ? (
                     <img src={project.icon} alt="" width={project.logoSize || 28} height={project.logoSize || 28} style={{ objectFit: "contain" }} />
                  ) : null}
               </div>
               <h3
                  style={{
                     fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                     fontSize: "1.05rem",
                     fontWeight: 700,
                     color: "var(--text-primary)",
                     lineHeight: 1.25,
                  }}
               >
                  {project.title}
               </h3>
            </div>

            {/* Description */}
            <p
               style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.85rem",
                  lineHeight: 1.7,
                  marginBottom: "1.25rem",
                  minHeight: "4rem",
               }}
            >
               {project.description}
            </p>

            {/* Tech stack */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "1.25rem" }}>
               {project.tech.map((t) => (
                  <span
                     key={t}
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.6rem",
                        padding: "0.2rem 0.55rem",
                        borderRadius: "0.3rem",
                        background: "rgba(139, 92, 246, 0.08)",
                        border: "1px solid rgba(139, 92, 246, 0.15)",
                        color: "var(--accent-secondary)",
                        letterSpacing: "0.04em",
                     }}
                  >
                     {t}
                  </span>
               ))}
            </div>

            {/* Actions — revealed on hover */}
            <AnimatePresence>
               {isHovered ? (
                  <motion.div
                     initial={{ opacity: 0, height: 0 }}
                     animate={{ opacity: 1, height: "auto" }}
                     exit={{ opacity: 0, height: 0 }}
                     transition={{ duration: 0.3 }}
                     style={{ display: "flex", gap: "0.6rem", overflow: "hidden" }}
                  >
                     <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                           flex: 1,
                           padding: "0.55rem 0.8rem",
                           borderRadius: 999,
                           background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                           color: "#fff",
                           fontFamily: "'Space Grotesk', sans-serif",
                           fontWeight: 600,
                           fontSize: "0.75rem",
                           textAlign: "center",
                           textDecoration: "none",
                           display: "flex",
                           alignItems: "center",
                           justifyContent: "center",
                           gap: "0.35rem",
                        }}
                     >
                        Live Demo <ExternalLink size={12} />
                     </a>
                     <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                           flex: 1,
                           padding: "0.55rem 0.8rem",
                           borderRadius: 999,
                           background: "transparent",
                           color: "var(--text-secondary)",
                           fontFamily: "'Space Grotesk', sans-serif",
                           fontWeight: 600,
                           fontSize: "0.75rem",
                           textAlign: "center",
                           textDecoration: "none",
                           border: "1.5px solid rgba(255, 255, 255, 0.1)",
                           display: "flex",
                           alignItems: "center",
                           justifyContent: "center",
                           gap: "0.35rem",
                        }}
                     >
                        <GitBranch size={12} /> Source
                     </a>
                  </motion.div>
               ) : (
                  <motion.div
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        color: "var(--text-muted)",
                        fontSize: "0.72rem",
                        fontFamily: "'Fira Code', monospace",
                     }}
                  >
                     <span>Hover to explore</span>
                     <ChevronRight size={12} />
                  </motion.div>
               )}
            </AnimatePresence>
         </div>
      </motion.div>
   );
}

export default function ProjectsSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });

   const [featured, ...rest] = PROJECTS;

   return (
      <section id="projects" style={{ position: "relative" }}>
         <div className="section-separator" />

         <div className="section">
            <div ref={titleRef}>
               <motion.p
                  className="section-label"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
               >
                  Projects
               </motion.p>
               <motion.h2
                  className="section-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 }}
               >
                  Things I&apos;ve{" "}
                  <span className="gradient-text">Built</span>
               </motion.h2>
               <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}
                  style={{
                     color: "var(--text-secondary)",
                     marginTop: "0.75rem",
                     fontSize: "0.92rem",
                     maxWidth: 500,
                  }}
               >
                  Each project represents a real problem solved with thoughtful engineering.
                  <br />
                  <span style={{ fontSize: "0.78rem", opacity: 0.5, fontStyle: "italic", display: "inline-block", marginTop: "0.4rem" }}>
                     *Live demos may take 1-2 min to spin up from cold start.
                  </span>
               </motion.p>
            </div>

            {/* Featured project — full width */}
            <div style={{ marginTop: "3rem" }}>
               <FeaturedProjectCard project={featured} />
            </div>

            {/* Remaining projects — 2-column grid */}
            <div
               style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  gap: "1.25rem",
                  marginTop: "1.25rem",
               }}
            >
               {rest.map((p, i) => (
                  <ProjectCard key={p.slug} project={p} index={i} />
               ))}
            </div>
         </div>
      </section>
   );
}
