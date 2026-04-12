"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

import { Blocks, Pizza, Bot, ShoppingCart, ExternalLink } from "lucide-react";

export interface Project {
   slug: string;
   title: string;
   description: string;
   tech: string[];
   icon: React.ElementType;
   gradient: string;
   liveUrl: string;
   githubUrl: string;
   longDescription: string;
   features: string[];
}

export const PROJECTS: Project[] = [
   {
      slug: "blockchain-crowdfunding",
      title: "Blockchain Crowdfunding DApp",
      description:
         "Decentralized crowdfunding platform on Ethereum. Smart contracts handle fund management, ensuring transparency and trustless transactions.",
      tech: ["Solidity", "React", "Web3.js", "Ethereum", "MetaMask"],
      icon: Blocks,
      gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
      liveUrl: "https://crowdfunding-bc.onrender.com/",
      githubUrl: "https://github.com/itzzFirenze/CrowdFunding-bc.git",
      longDescription:
         "A fully decentralized crowdfunding platform where campaign funds are managed through Ethereum smart contracts. Users can create campaigns, pledge funds, and withdraw only when goals are met — all without a central authority.",
      features: [
         "Smart contract-based fund escrow",
         "MetaMask wallet integration",
         "Real-time campaign progress tracking",
         "Refund mechanism for failed campaigns",
      ],
   },
   {
      slug: "food-ordering-mern",
      title: "Food Ordering Platform",
      description:
         "Full-stack MERN application with real-time order tracking, restaurant management, user authentication, and payment integration.",
      tech: ["MongoDB", "Express.js", "React", "Node.js", "JWT"],
      icon: Pizza,
      gradient: "linear-gradient(135deg, #f97316, #eab308)",
      liveUrl: "https://food-delivery-app-frontend-ocvi.onrender.com",
      githubUrl: "https://github.com/itzzFirenze/Food-Delivery-app.git",
      longDescription:
         "A production-grade food ordering platform built on the MERN stack. Features multi-restaurant support, real-time order status updates, a cart system, and secure JWT-based authentication for customers and restaurant owners.",
      features: [
         "Real-time order tracking via WebSockets",
         "Multi-restaurant support",
         "Secure JWT authentication",
         "Admin dashboard for restaurant owners",
      ],
   },
   {
      slug: "ai-exam-management",
      title: "AI Exam Management System",
      description:
         "Intelligent exam platform with AI-powered grading, OCR answer-sheet scanning, automated report generation, and cheat detection.",
      tech: ["MongoDB", "Express.js", "React", "Node.js", "OpenAI API"],
      icon: Bot,
      gradient: "linear-gradient(135deg, #6366f1, #22d3ee)",
      liveUrl: "https://ai-exam-frontend-n8f4.onrender.com",
      githubUrl: "https://github.com/itzzFirenze/ai-exam.git",
      longDescription:
         "An end-to-end AI-powered exam management platform that automates grading via OCR text extraction and language model evaluation. Generates analytical reports for educators and flags potential academic integrity issues.",
      features: [
         "OCR-based answer sheet scanning",
         "AI-powered automated grading",
         "Plagiarism & cheat detection",
         "Detailed performance analytics dashboard",
      ],
   },
   {
      slug: "ecommerce-platform",
      title: "E-Commerce Platform",
      description:
         "Feature-rich e-commerce solution with product management, shopping cart, payment gateway, and admin analytics dashboard.",
      tech: ["MongoDB", "Express.js", "Node.js", "React"],
      icon: ShoppingCart,
      gradient: "linear-gradient(135deg, #10b981, #06b6d4)",
      liveUrl: "https://antonys-store-frontend.onrender.com",
      githubUrl: "https://github.com/itzzFirenze/antonys-store.git",
      longDescription:
         "A fully-featured e-commerce web application built with PHP and MySQL. Includes product listing, category filtering, a shopping cart, secure Stripe checkout, and an admin panel for inventory and order management.",
      features: [
         "Product catalog with category filters",
         "Secure Stripe payment integration",
         "Order tracking & history",
         "Admin panels for inventory management",
      ],
   },
];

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
         <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <span style={{ fontSize: "2rem", display: "flex", alignItems: "center" }}>
               <Icon size={32} />
            </span>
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
            }}
         >
            {project.description}
         </p>

         {/* Tech stack */}
         <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.5rem" }}>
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
               href={project.githubUrl}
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
                  display: "block",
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
               View Project
            </a>
            <a
               href={project.liveUrl}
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
               Live Demo <ExternalLink size={14} />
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
                  Each project represents a real problem solved with thoughtful engineering.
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
