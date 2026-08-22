"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Blocks, Pizza, Bot, ShoppingCart, ExternalLink, GitBranch, ArrowLeft } from "lucide-react";
import type { Project } from "@/data/projects";

const ICON_MAP = { Blocks, Pizza, Bot, ShoppingCart } as const;

type ClientSafeProject = Omit<Project, "icon">;

export default function ProjectDetailClient({ project }: { project: ClientSafeProject }) {
   const Icon = ICON_MAP[project.iconName as keyof typeof ICON_MAP];

   return (
      <div className="grid-bg" style={{ minHeight: "100vh", background: "var(--bg-primary)", color: "var(--text-primary)" }}>
         {/* Header — reads like an editor file tab that expanded into a page */}
         <div style={{ padding: "7rem 1.5rem 3.5rem", maxWidth: 820, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
               <Link
                  href="/#projects"
                  className="mono-label panel-hover"
                  style={{
                     display: "inline-flex",
                     alignItems: "center",
                     gap: "0.5rem",
                     textDecoration: "none",
                     padding: "0.4rem 0.9rem",
                     border: "1px solid var(--hairline)",
                     borderRadius: 4,
                  }}
               >
                  <ArrowLeft size={13} /> back to /projects
               </Link>
            </motion.div>

            {/* File-tab style title bar */}
            <motion.div
               initial={{ opacity: 0, y: 16 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.15, duration: 0.5 }}
               className="panel"
               style={{ marginTop: "2rem", borderRadius: "var(--radius-md)", overflow: "hidden" }}
            >
               <div
                  style={{
                     display: "flex",
                     alignItems: "center",
                     gap: "0.75rem",
                     padding: "0.75rem 1.25rem",
                     borderBottom: "1px solid var(--hairline)",
                     background: "var(--bg-secondary)",
                  }}
               >
                  <div style={{ display: "flex", gap: 5 }}>
                     <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-red)" }} />
                     <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-primary)" }} />
                     <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-teal)" }} />
                  </div>
                  <span className="mono-label">{project.slug}.project</span>
               </div>

               <div style={{ padding: "2.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                     {Icon && (
                        <div
                           className="bracketed"
                           style={{
                              width: 56,
                              height: 56,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "var(--accent-primary)",
                           }}
                        >
                           <Icon size={28} />
                        </div>
                     )}
                     <h1
                        style={{
                           fontFamily: "var(--font-display)",
                           fontSize: "clamp(1.6rem, 4vw, 2.5rem)",
                           fontWeight: 800,
                           letterSpacing: "-0.02em",
                           textTransform: "uppercase",
                        }}
                     >
                        {project.title}
                     </h1>
                  </div>

                  <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "1.75rem" }}>
                     {project.description}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                     {project.tech.map((t) => (
                        <span
                           key={t}
                           className="mono-label panel-subtle"
                           style={{ padding: "0.3rem 0.7rem", borderRadius: 3, color: "var(--accent-teal)" }}
                        >
                           {t}
                        </span>
                     ))}
                  </div>
               </div>
            </motion.div>
         </div>

         {/* Content */}
         <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 1.5rem 6rem" }}>
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3, duration: 0.5 }}
               style={{ marginBottom: "3rem" }}
            >
               <div className="mono-label" style={{ marginBottom: "0.75rem" }}>// overview</div>
               <p style={{ color: "var(--text-secondary)", lineHeight: 1.85, fontSize: "0.95rem" }}>
                  {project.longDescription}
               </p>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4, duration: 0.5 }}
               style={{ marginBottom: "3rem" }}
            >
               <div className="mono-label" style={{ marginBottom: "1rem" }}>// key features</div>
               <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 0 }}>
                  {project.features.map((f, i) => (
                     <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.45 + i * 0.06 }}
                        className="panel-hover"
                        style={{
                           display: "flex",
                           alignItems: "baseline",
                           gap: "1rem",
                           padding: "0.85rem 0",
                           borderBottom: "1px solid var(--hairline)",
                           fontSize: "0.9rem",
                           color: "var(--text-secondary)",
                        }}
                     >
                        <span className="mono-label" style={{ color: "var(--accent-primary)", flexShrink: 0 }}>
                           {String(i + 1).padStart(2, "0")}
                        </span>
                        {f}
                     </motion.li>
                  ))}
               </ul>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, y: 16 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.6 }}
               style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
            >
               <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-solid">
                  Live demo <ExternalLink size={15} />
               </a>
               <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <GitBranch size={15} /> View on GitHub
               </a>
            </motion.div>
         </div>
      </div>
   );
}