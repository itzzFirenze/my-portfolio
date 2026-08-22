"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, GitBranch, ChevronRight, ArrowRight } from "lucide-react";
import { Project, PROJECTS } from "@/data/projects";

function RecentProjectBanner({ project }: { project: Project }) {
   const ref = useRef<HTMLDivElement>(null);
   const inView = useInView(ref, { once: true, margin: "-80px" });

   return (
      <motion.div
         ref={ref}
         initial={{ opacity: 0, y: 24 }}
         animate={inView ? { opacity: 1, y: 0 } : {}}
         transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
         className="panel panel-hover"
         style={{
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
            marginBottom: "1.25rem",
         }}
      >
         {/* Header */}
         <div
            style={{
               display: "flex",
               alignItems: "center",
               gap: "0.6rem",
               padding: "0.65rem 1.25rem",
               borderBottom: "1px solid var(--hairline)",
               background: "var(--bg-secondary)",
            }}
         >
            <span
               className="mono-label"
               style={{
                  color: "var(--accent-teal)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
               }}
            >
               <span
                  style={{
                     width: 6,
                     height: 6,
                     borderRadius: "50%",
                     background: "var(--accent-teal)",
                     animation: "status-pulse 2s ease-in-out infinite",
                  }}
               />
               most recent
            </span>

            <span className="mono-label">/ {project.slug}</span>
         </div>

         {/* Main content */}
         <div className="recent-project-grid">
            {/* Left — project info */}
            <div
               style={{
                  padding: "2rem 2.25rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
               }}
            >
               <div
                  style={{
                     display: "flex",
                     alignItems: "center",
                     gap: "0.75rem",
                  }}
               >
                  <div
                     className="bracketed"
                     style={{
                        width: 48,
                        height: 48,
                        borderRadius: "var(--radius-sm)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                        background: "var(--bg-elevated)",
                        flexShrink: 0,
                     }}
                  >
                     {typeof project.icon === "string" ? (
                        <img
                           src={project.icon}
                           alt=""
                           width={project.logoSize || 28}
                           height={project.logoSize || 28}
                           style={{ objectFit: "contain" }}
                        />
                     ) : null}
                  </div>

                  <h3
                     style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.25rem",
                        fontWeight: 800,
                        textTransform: "uppercase",
                     }}
                  >
                     {project.title}
                  </h3>
               </div>

               <p
                  style={{
                     color: "var(--text-secondary)",
                     fontSize: "0.88rem",
                     lineHeight: 1.7,
                     maxWidth: 620,
                  }}
               >
                  {project.longDescription || project.description}
               </p>

               {/* Tech stack */}
               <div>
                  <div
                     className="mono-label"
                     style={{
                        marginBottom: "0.65rem",
                     }}
                  >
                     // tech stack
                  </div>

                  <div
                     style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.4rem",
                     }}
                  >
                     {project.tech.map((t) => (
                        <span
                           key={t}
                           className="mono-label panel-subtle"
                           style={{
                              padding: "0.25rem 0.6rem",
                              borderRadius: 3,
                              color: "var(--accent-teal)",
                           }}
                        >
                           {t}
                        </span>
                     ))}
                  </div>
               </div>

               {/* Buttons */}
               <div
                  style={{
                     display: "flex",
                     gap: "0.75rem",
                     marginTop: "0.35rem",
                  }}
               >
                  <a
                     href={project.liveUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="btn-solid"
                     style={{
                        padding: "0.6rem 1.3rem",
                        fontSize: "0.78rem",
                     }}
                  >
                     Live demo <ExternalLink size={13} />
                  </a>

                  <a
                     href={project.githubUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="btn-ghost"
                     style={{
                        padding: "0.6rem 1.3rem",
                        fontSize: "0.78rem",
                     }}
                  >
                     <GitBranch size={13} /> Source
                  </a>
               </div>
            </div>

            {/* Right — key features */}
            <div
               style={{
                  padding: "2rem 2.25rem",
                  borderLeft: "1px solid var(--hairline)",
                  background: "rgba(237,235,230,0.015)",
               }}
            >
               <div
                  className="mono-label"
                  style={{ marginBottom: "1rem" }}
               >
                  // key features
               </div>

               <div
                  style={{
                     display: "flex",
                     flexDirection: "column",
                  }}
               >
                  {project.features.map((f, i) => (
                     <div
                        key={i}
                        style={{
                           display: "flex",
                           alignItems: "baseline",
                           gap: "0.75rem",
                           padding: "0.6rem 0",
                           borderBottom:
                              i < project.features.length - 1
                                 ? "1px solid var(--hairline)"
                                 : "none",
                        }}
                     >
                        <span
                           className="mono-label"
                           style={{
                              color: "var(--accent-primary)",
                           }}
                        >
                           {String(i + 1).padStart(2, "0")}
                        </span>

                        <span
                           style={{
                              fontSize: "0.84rem",
                              color: "var(--text-secondary)",
                           }}
                        >
                           {f}
                        </span>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         <style jsx>{`
            .recent-project-grid {
               display: grid;
               grid-template-columns: 1fr 1fr;
            }

            @media (max-width: 768px) {
               .recent-project-grid {
                  grid-template-columns: 1fr;
               }

               .recent-project-grid > div:last-child {
                  border-left: none !important;
                  border-top: 1px solid var(--hairline);
               }
            }
         `}</style>
      </motion.div>
   );
}

function FeaturedProjectCard({ project }: { project: Project }) {
   const ref = useRef<HTMLDivElement>(null);
   const inView = useInView(ref, { once: true, margin: "-80px" });

   return (
      <motion.div
         ref={ref}
         initial={{ opacity: 0, y: 32 }}
         animate={inView ? { opacity: 1, y: 0 } : {}}
         transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
         className="panel"
         style={{ borderRadius: "var(--radius-md)", overflow: "hidden" }}
      >
         <div
            style={{
               display: "flex",
               alignItems: "center",
               gap: "0.6rem",
               padding: "0.75rem 1.25rem",
               borderBottom: "1px solid var(--hairline)",
               background: "var(--bg-secondary)",
            }}
         >
            <span className="mono-label" style={{ color: "var(--accent-primary)" }}>
               ★ featured
            </span>
            <span className="mono-label">/ {project.slug}</span>
         </div>

         <div
            style={{
               display: "grid",
               gridTemplateColumns: "1fr 1fr",
               gap: "0",
            }}
            className="featured-grid"
         >
            {/* Left */}
            <div style={{ padding: "2.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
               <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div
                     className="bracketed"
                     style={{
                        width: 48,
                        height: 48,
                        borderRadius: "var(--radius-sm)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                        background: "var(--bg-elevated)",
                     }}
                  >
                     {typeof project.icon === "string" ? (
                        <img src={project.icon} alt="" width={project.logoSize || 28} height={project.logoSize || 28} style={{ objectFit: "contain" }} />
                     ) : null}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 800, textTransform: "uppercase" }}>
                     {project.title}
                  </h3>
               </div>

               <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.75 }}>{project.longDescription}</p>

               <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {project.tech.map((t) => (
                     <span key={t} className="mono-label panel-subtle" style={{ padding: "0.25rem 0.6rem", borderRadius: 3, color: "var(--accent-teal)" }}>
                        {t}
                     </span>
                  ))}
               </div>

               <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-solid" style={{ padding: "0.6rem 1.4rem", fontSize: "0.78rem" }}>
                     Live demo <ExternalLink size={13} />
                  </a>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ padding: "0.6rem 1.4rem", fontSize: "0.78rem" }}>
                     <GitBranch size={13} /> Source
                  </a>
               </div>
            </div>

            {/* Right — features */}
            <div style={{ padding: "2.25rem", borderLeft: "1px solid var(--hairline)", background: "rgba(237,235,230,0.015)" }}>
               <div className="mono-label" style={{ marginBottom: "1rem" }}>
                  // key features
               </div>
               <div style={{ display: "flex", flexDirection: "column" }}>
                  {project.features.map((f, i) => (
                     <div
                        key={i}
                        style={{
                           display: "flex",
                           alignItems: "baseline",
                           gap: "0.75rem",
                           padding: "0.6rem 0",
                           borderBottom: i < project.features.length - 1 ? "1px solid var(--hairline)" : "none",
                        }}
                     >
                        <span className="mono-label" style={{ color: "var(--accent-primary)" }}>
                           {String(i + 1).padStart(2, "0")}
                        </span>
                        <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{f}</span>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         <style jsx>{`
            @media (max-width: 768px) {
               .featured-grid {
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
         initial={{ opacity: 0, y: 32 }}
         animate={inView ? { opacity: 1, y: 0 } : {}}
         transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
         className="panel panel-hover"
         style={{ borderRadius: "var(--radius-md)", overflow: "hidden" }}
         onMouseEnter={() => setIsHovered(true)}
         onMouseLeave={() => setIsHovered(false)}
      >
         <div
            style={{
               display: "flex",
               alignItems: "center",
               gap: "0.6rem",
               padding: "0.6rem 1rem",
               borderBottom: "1px solid var(--hairline)",
               background: "var(--bg-secondary)",
            }}
         >
            <div style={{ display: "flex", gap: 4 }}>
               <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-red)" }} />
               <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-primary)" }} />
               <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-teal)" }} />
            </div>
            <span className="mono-label">/{project.slug}</span>
         </div>

         <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "0.9rem" }}>
               <div
                  style={{
                     width: 38,
                     height: 38,
                     borderRadius: "var(--radius-sm)",
                     background: "var(--bg-elevated)",
                     border: "1px solid var(--hairline)",
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                     overflow: "hidden",
                     flexShrink: 0,
                  }}
               >
                  {typeof project.icon === "string" ? (
                     <img src={project.icon} alt="" width={project.logoSize || 22} height={project.logoSize || 22} style={{ objectFit: "contain" }} />
                  ) : null}
               </div>
               <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, textTransform: "uppercase" }}>
                  {project.title}
               </h3>
            </div>

            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", lineHeight: 1.7, marginBottom: "1.1rem", minHeight: "4rem" }}>
               {project.description}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "1.1rem" }}>
               {project.tech.map((t) => (
                  <span key={t} className="mono-label panel-subtle" style={{ padding: "0.2rem 0.5rem", borderRadius: 3, color: "var(--accent-secondary)" }}>
                     {t}
                  </span>
               ))}
            </div>

            <AnimatePresence>
               {isHovered ? (
                  <motion.div
                     initial={{ opacity: 0, height: 0 }}
                     animate={{ opacity: 1, height: "auto" }}
                     exit={{ opacity: 0, height: 0 }}
                     transition={{ duration: 0.25 }}
                     style={{ display: "flex", gap: "0.5rem", overflow: "hidden" }}
                  >
                     <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-solid" style={{ flex: 1, justifyContent: "center", padding: "0.5rem", fontSize: "0.72rem" }}>
                        Demo <ExternalLink size={12} />
                     </a>
                     <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ flex: 1, justifyContent: "center", padding: "0.5rem", fontSize: "0.72rem" }}>
                        <GitBranch size={12} /> Source
                     </a>
                  </motion.div>
               ) : (
                  <motion.div
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     className="mono-label"
                     style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}
                  >
                     hover to explore <ChevronRight size={12} />
                  </motion.div>
               )}
            </AnimatePresence>
         </div>
      </motion.div>
   );
}

const FEATURED_SLUG = "ai-exam-management";
const RECENT_SLUG = "pitwall";

export default function ProjectsSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });

   const recent = PROJECTS.find((p) => p.slug === RECENT_SLUG);
   const featured = PROJECTS.find((p) => p.slug === FEATURED_SLUG);
   const rest = PROJECTS.filter((p) => p.slug !== RECENT_SLUG && p.slug !== FEATURED_SLUG);

   return (
      <section id="projects" style={{ position: "relative" }}>
         <div className="section-separator" />
         <div className="section">
            <div ref={titleRef}>
               <motion.p className="section-label" initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
                  projects
               </motion.p>
               <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
                  Things I&apos;ve <span className="gradient-text">built</span>
               </motion.h2>
               <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}
                  style={{ color: "var(--text-secondary)", marginTop: "0.75rem", fontSize: "0.92rem", maxWidth: 500 }}
               >
                  Each project represents a real problem solved with thoughtful engineering.
                  <br />
                  <span className="mono-label" style={{ display: "inline-block", marginTop: "0.4rem" }}>
                     * live demos may take 1–2 min to spin up from cold start
                  </span>
               </motion.p>
            </div>

            <div style={{ marginTop: "3rem" }}>
               {recent && <RecentProjectBanner project={recent} />}
               {featured && <FeaturedProjectCard project={featured} />}
            </div>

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