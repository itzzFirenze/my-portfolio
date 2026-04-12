"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Blocks, Pizza, Bot, ShoppingCart } from "lucide-react";
import type { Project } from "@/data/projects";

const ICON_MAP = { Blocks, Pizza, Bot, ShoppingCart } as const;


type ClientSafeProject = Omit<Project, "icon">;

export default function ProjectDetailClient({
   project,
}: {
   project: ClientSafeProject;
}) {
   const Icon = ICON_MAP[project.iconName as keyof typeof ICON_MAP];
   return (
      <div
         style={{
            minHeight: "100vh",
            background: "var(--bg-primary)",
            color: "var(--text-primary)",
            padding: "0",
         }}
      >
         {/* Header with gradient */}
         <div
            style={{
               padding: "6rem 1.5rem 4rem",
               textAlign: "center",
               position: "relative",
               overflow: "hidden",
            }}
         >
            {/* Glow backdrop */}
            <div
               style={{
                  position: "absolute",
                  inset: 0,
                  background: `radial-gradient(ellipse 60% 60% at 50% 50%, ${project.gradient.includes("#6366f1") ? "rgba(99,102,241,0.15)" : "rgba(34,211,238,0.12)"
                     } 0%, transparent 70%)`,
                  pointerEvents: "none",
               }}
            />

            {/* Back link */}
            <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.4 }}
               style={{ display: "flex", justifyContent: "center", marginBottom: "2rem" }}
            >
               <Link
                  href="/#projects"
                  style={{
                     display: "inline-flex",
                     alignItems: "center",
                     gap: "0.4rem",
                     fontFamily: "'Fira Code', monospace",
                     fontSize: "0.75rem",
                     letterSpacing: "0.12em",
                     color: "var(--text-muted)",
                     textDecoration: "none",
                     transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent-cyan)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
               >
                  ← Back to portfolio
               </Link>
            </motion.div>

            <motion.div
               initial={{ scale: 0, rotate: -20 }}
               animate={{ scale: 1, rotate: 0 }}
               transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
               style={{ display: "flex", justifyContent: "center", marginBottom: "1.25rem" }}
            >
               {Icon && (
                  <span style={{ color: "var(--text-primary)" }}>
                     <Icon size={64} />
                  </span>
               )}
            </motion.div>

            <motion.h1
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1, duration: 0.5 }}
               style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(1.8rem, 5vw, 3rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  marginBottom: "1rem",
               }}
            >
               {project.title}
            </motion.h1>

            <motion.p
               initial={{ opacity: 0, y: 16 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2, duration: 0.5 }}
               style={{
                  color: "var(--text-secondary)",
                  fontSize: "1rem",
                  maxWidth: 560,
                  margin: "0 auto 2rem",
                  lineHeight: 1.7,
               }}
            >
               {project.description}
            </motion.p>

            {/* Tech stack */}
            <motion.div
               initial={{ opacity: 0, y: 12 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center" }}
            >
               {project.tech.map((t) => (
                  <span
                     key={t}
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.7rem",
                        padding: "0.3rem 0.75rem",
                        borderRadius: "0.375rem",
                        background: "rgba(99,102,241,0.12)",
                        border: "1px solid rgba(99,102,241,0.25)",
                        color: "var(--accent-primary)",
                        letterSpacing: "0.04em",
                     }}
                  >
                     {t}
                  </span>
               ))}
            </motion.div>
         </div>

         {/* Content */}
         <div
            style={{
               maxWidth: 800,
               margin: "0 auto",
               padding: "0 1.5rem 6rem",
            }}
         >
            {/* Separator */}
            <div
               style={{
                  height: 1,
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
                  marginBottom: "3rem",
               }}
            />

            {/* Overview */}
            <motion.div
               initial={{ opacity: 0, y: 24 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4, duration: 0.5 }}
               style={{ marginBottom: "3rem" }}
            >
               <h2
                  style={{
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontSize: "1.25rem",
                     fontWeight: 700,
                     marginBottom: "1rem",
                     color: "var(--accent-cyan)",
                  }}
               >
                  Overview
               </h2>
               <p
                  style={{
                     color: "var(--text-secondary)",
                     lineHeight: 1.8,
                     fontSize: "0.95rem",
                  }}
               >
                  {project.longDescription}
               </p>
            </motion.div>

            {/* Features */}
            <motion.div
               initial={{ opacity: 0, y: 24 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5, duration: 0.5 }}
               style={{ marginBottom: "3rem" }}
            >
               <h2
                  style={{
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontSize: "1.25rem",
                     fontWeight: 700,
                     marginBottom: "1.25rem",
                     color: "var(--accent-cyan)",
                  }}
               >
                  Key Features
               </h2>
               <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {project.features.map((f, i) => (
                     <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.55 + i * 0.08 }}
                        style={{
                           display: "flex",
                           alignItems: "center",
                           gap: "0.75rem",
                           padding: "0.875rem 1.25rem",
                           borderRadius: "0.75rem",
                           background: "rgba(255,255,255,0.03)",
                           border: "1px solid rgba(255,255,255,0.06)",
                           fontFamily: "'Space Grotesk', sans-serif",
                           fontSize: "0.875rem",
                           color: "var(--text-secondary)",
                        }}
                     >
                        <span
                           style={{
                              color: "var(--accent-primary)",
                              fontSize: "0.7rem",
                              fontFamily: "'Fira Code', monospace",
                           }}
                        >
                           ▸
                        </span>
                        {f}
                     </motion.li>
                  ))}
               </ul>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.7 }}
               style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
            >
               <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                     padding: "0.875rem 2rem",
                     borderRadius: 999,
                     background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                     color: "#fff",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontWeight: 700,
                     fontSize: "0.875rem",
                     textDecoration: "none",
                     boxShadow: "0 8px 24px rgba(99,102,241,0.4)",
                     transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                     (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 40px rgba(99,102,241,0.55)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLElement).style.transform = "";
                     (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(99,102,241,0.4)";
                  }}
               >
                  Live Demo ↗
               </a>
               <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                     padding: "0.875rem 2rem",
                     borderRadius: 999,
                     background: "rgba(255,255,255,0.06)",
                     color: "var(--text-primary)",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontWeight: 700,
                     fontSize: "0.875rem",
                     textDecoration: "none",
                     border: "1.5px solid rgba(255,255,255,0.1)",
                     transition: "border-color 0.2s ease, transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.5)";
                     (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                     (e.currentTarget as HTMLElement).style.transform = "";
                  }}
               >
                  View on GitHub
               </a>
            </motion.div>
         </div>
      </div>
   );
}
