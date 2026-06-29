"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Blocks, Pizza, Bot, ShoppingCart, ExternalLink, GitBranch, ChevronRight, ArrowLeft } from "lucide-react";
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
         {/* Header */}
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
                  background: `radial-gradient(ellipse 60% 60% at 50% 50%, rgba(139, 92, 246, 0.12) 0%, transparent 70%)`,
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
                     gap: "0.5rem",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontSize: "0.8rem",
                     fontWeight: 500,
                     letterSpacing: "0.04em",
                     color: "var(--text-muted)",
                     textDecoration: "none",
                     padding: "0.4rem 1rem",
                     borderRadius: 999,
                     background: "rgba(255, 255, 255, 0.03)",
                     border: "1px solid rgba(255, 255, 255, 0.06)",
                     transition: "color 0.2s ease, border-color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLElement).style.color = "var(--accent-primary)";
                     (e.currentTarget as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                     (e.currentTarget as HTMLElement).style.borderColor = "rgba(255, 255, 255, 0.06)";
                  }}
               >
                  <ArrowLeft size={14} /> Back to portfolio
               </Link>
            </motion.div>

            <motion.div
               initial={{ scale: 0, rotate: -20 }}
               animate={{ scale: 1, rotate: 0 }}
               transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
               style={{ display: "flex", justifyContent: "center", marginBottom: "1.25rem" }}
            >
               {Icon && (
                  <div
                     className="glass"
                     style={{
                        width: 80,
                        height: 80,
                        borderRadius: "1.25rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--text-primary)",
                     }}
                  >
                     <Icon size={40} />
                  </div>
               )}
            </motion.div>

            <motion.h1
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1, duration: 0.5 }}
               style={{
                  fontFamily: "'Syne', 'Space Grotesk', sans-serif",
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
                  fontSize: "0.95rem",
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
                     className="glass-subtle"
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.68rem",
                        padding: "0.3rem 0.75rem",
                        borderRadius: "0.375rem",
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
                  background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.06), transparent)",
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
                     fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                     fontSize: "1.25rem",
                     fontWeight: 700,
                     marginBottom: "1rem",
                     color: "var(--accent-teal)",
                  }}
               >
                  Overview
               </h2>
               <p
                  style={{
                     color: "var(--text-secondary)",
                     lineHeight: 1.8,
                     fontSize: "0.92rem",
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
                     fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                     fontSize: "1.25rem",
                     fontWeight: 700,
                     marginBottom: "1.25rem",
                     color: "var(--accent-teal)",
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
                        className="glass-subtle gradient-border"
                        style={{
                           display: "flex",
                           alignItems: "center",
                           gap: "0.75rem",
                           padding: "0.9rem 1.25rem",
                           borderRadius: "0.875rem",
                           fontFamily: "'Space Grotesk', sans-serif",
                           fontSize: "0.875rem",
                           color: "var(--text-secondary)",
                           transition: "transform 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                           (e.currentTarget as HTMLElement).style.transform = "translateX(6px)";
                        }}
                        onMouseLeave={(e) => {
                           (e.currentTarget as HTMLElement).style.transform = "";
                        }}
                     >
                        <ChevronRight size={14} style={{ color: "var(--accent-primary)", flexShrink: 0 }} />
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
                  className="gradient-border"
                  style={{
                     padding: "0.9rem 2rem",
                     borderRadius: 999,
                     background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                     color: "#fff",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontWeight: 700,
                     fontSize: "0.875rem",
                     textDecoration: "none",
                     boxShadow: "0 8px 24px rgba(139, 92, 246, 0.35)",
                     transition: "transform 0.25s ease, box-shadow 0.25s ease",
                     display: "inline-flex",
                     alignItems: "center",
                     gap: "0.5rem",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                     (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 40px rgba(139, 92, 246, 0.5)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLElement).style.transform = "";
                     (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(139, 92, 246, 0.35)";
                  }}
               >
                  Live Demo <ExternalLink size={15} />
               </a>
               <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass gradient-border"
                  style={{
                     padding: "0.9rem 2rem",
                     borderRadius: 999,
                     color: "var(--text-primary)",
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontWeight: 700,
                     fontSize: "0.875rem",
                     textDecoration: "none",
                     transition: "transform 0.25s ease, border-color 0.2s ease",
                     display: "inline-flex",
                     alignItems: "center",
                     gap: "0.5rem",
                  }}
                  onMouseEnter={(e) => {
                     (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                     (e.currentTarget as HTMLElement).style.transform = "";
                  }}
               >
                  <GitBranch size={15} /> View on GitHub
               </a>
            </motion.div>
         </div>
      </div>
   );
}
