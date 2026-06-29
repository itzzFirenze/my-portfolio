"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";

const TIMELINE = [
   {
      period: "2024 – Present",
      role: "Master of Computer Applications",
      company: "Rajiv Gandhi Institute of Technology, Kottayam",
      type: "Education",
      desc: "Graduated with a Master of Computer Applications from APJ Abdul Kalam Technological University. Built strong expertise in full-stack web development, database systems, and applied AI concepts. Developed projects including a web-based exam platform with AI-powered question generation and evaluation, along with multiple MERN stack applications.",
      tags: ["MERN Stack", "Next.js", "MongoDB", "Node.js", "AI Integration", "DBMS"],
      icon: GraduationCap,
      accentColor: "var(--accent-primary)",
   },
   {
      period: "Nov 2023 – Feb 2024",
      role: "Software Development Intern",
      company: "Xmigrate",
      type: "Internship",
      desc: "Worked on developing a responsive company website for Xmigrate using Next.js and Tailwind CSS. Built modern UI components to showcase services and company information, ensuring clean design and smooth user experience.",
      tags: ["Next.js", "TailwindCSS"],
      icon: Briefcase,
      accentColor: "var(--accent-teal)",
   },
   {
      period: "2022 – 2024",
      role: "Bachelor of Computer Applications",
      company: "Mar Augusthinos College, Ramapuram",
      type: "Education",
      desc: "Graduated with a Bachelor of Computer Applications from Mahatma Gandhi University. Developed a solid foundation in data structures, algorithms, DBMS, and web development. Completed academic projects such as a Student Management System and Pharmacy Management System, focusing on practical implementation and problem-solving.",
      tags: ["DSA", "DBMS", "SQL", "Web Development", "OOP"],
      icon: GraduationCap,
      accentColor: "var(--accent-warm)",
   },
];

function TimelineItem({
   item,
   index,
}: {
   item: (typeof TIMELINE)[0];
   index: number;
}) {
   const ref = useRef<HTMLDivElement>(null);
   const inView = useInView(ref, { once: true, margin: "-60px" });
   const Icon = item.icon as React.ElementType;

   return (
      <motion.div
         ref={ref}
         initial={{ opacity: 0, x: -30 }}
         animate={inView ? { opacity: 1, x: 0 } : {}}
         transition={{
            delay: index * 0.15,
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
         }}
         style={{
            position: "relative",
            marginBottom: "2rem",
         }}
      >
         {/* Timeline node */}
         <div
            style={{
               position: "absolute",
               left: "calc(-2rem - 8px)",
               top: "1.5rem",
               width: 16,
               height: 16,
               borderRadius: "50%",
               background: item.accentColor,
               border: "3px solid var(--bg-primary)",
               boxShadow: `0 0 16px ${item.accentColor === "var(--accent-primary)" ? "rgba(139, 92, 246, 0.5)" : item.accentColor === "var(--accent-teal)" ? "rgba(45, 212, 191, 0.5)" : "rgba(245, 158, 11, 0.5)"}`,
            }}
         />

         {/* Card */}
         <div
            className="glass"
            style={{
               borderRadius: "1.25rem",
               padding: "1.75rem",
               transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.4s ease",
               borderLeft: `3px solid ${item.accentColor}`,
            }}
            onMouseEnter={(e) => {
               (e.currentTarget as HTMLElement).style.transform = "translateX(8px) translateY(-2px)";
               (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 24px 48px rgba(0,0,0,0.4), 0 0 30px rgba(139, 92, 246, 0.08)";
            }}
            onMouseLeave={(e) => {
               (e.currentTarget as HTMLElement).style.transform = "";
               (e.currentTarget as HTMLElement).style.boxShadow = "";
            }}
         >
            <div
               style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  marginBottom: "0.75rem",
               }}
            >
               <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  {/* Icon in frosted glass circle */}
                  <div
                     className="glass-subtle"
                     style={{
                        width: 40,
                        height: 40,
                        borderRadius: "0.75rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        color: item.accentColor,
                     }}
                  >
                     <Icon size={18} />
                  </div>
                  <div>
                     <h3
                        style={{
                           fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                           fontSize: "1rem",
                           fontWeight: 700,
                           color: "var(--text-primary)",
                        }}
                     >
                        {item.role}
                     </h3>
                     <p
                        style={{
                           fontFamily: "'Space Grotesk', sans-serif",
                           fontSize: "0.82rem",
                           color: item.accentColor,
                           fontWeight: 500,
                        }}
                     >
                        {item.company}
                     </p>
                  </div>
               </div>
               <div
                  style={{
                     display: "flex",
                     flexDirection: "column",
                     alignItems: "flex-end",
                     gap: "0.4rem",
                  }}
               >
                  {/* Year badge */}
                  <span
                     className="glass-subtle"
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.68rem",
                        padding: "0.3rem 0.7rem",
                        borderRadius: 999,
                        color: "var(--text-secondary)",
                        letterSpacing: "0.05em",
                     }}
                  >
                     {item.period}
                  </span>
                  <span
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.58rem",
                        padding: "0.2rem 0.55rem",
                        borderRadius: 999,
                        background: `${item.accentColor === "var(--accent-primary)" ? "rgba(139, 92, 246, 0.1)" : item.accentColor === "var(--accent-teal)" ? "rgba(45, 212, 191, 0.1)" : "rgba(245, 158, 11, 0.1)"}`,
                        border: `1px solid ${item.accentColor === "var(--accent-primary)" ? "rgba(139, 92, 246, 0.2)" : item.accentColor === "var(--accent-teal)" ? "rgba(45, 212, 191, 0.2)" : "rgba(245, 158, 11, 0.2)"}`,
                        color: item.accentColor,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                     }}
                  >
                     {item.type}
                  </span>
               </div>
            </div>

            <p
               style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.85rem",
                  lineHeight: 1.75,
                  marginBottom: "1rem",
               }}
            >
               {item.desc}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
               {item.tags.map((t) => (
                  <span
                     key={t}
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.6rem",
                        padding: "0.2rem 0.5rem",
                        borderRadius: "0.25rem",
                        background: "rgba(45, 212, 191, 0.06)",
                        border: "1px solid rgba(45, 212, 191, 0.12)",
                        color: "var(--accent-teal)",
                        letterSpacing: "0.04em",
                     }}
                  >
                     {t}
                  </span>
               ))}
            </div>
         </div>
      </motion.div>
   );
}

export default function ExperienceSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });

   const containerRef = useRef<HTMLDivElement>(null);
   const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start 80%", "end 20%"],
   });
   const beamHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

   return (
      <section id="experience" style={{ position: "relative" }}>
         <div className="section-separator" />

         <div className="section">
            <div ref={titleRef}>
               <motion.p
                  className="section-label"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
               >
                  Experience
               </motion.p>
               <motion.h2
                  className="section-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 }}
               >
                  My <span className="gradient-text">Journey</span>
               </motion.h2>
            </div>

            <div
               ref={containerRef}
               style={{
                  position: "relative",
                  marginTop: "3rem",
                  paddingLeft: "2rem",
               }}
            >
               {/* Static dim track */}
               <div
                  style={{
                     position: "absolute",
                     left: 0,
                     top: 0,
                     bottom: 0,
                     width: 2,
                     background: "rgba(139, 92, 246, 0.1)",
                     borderRadius: 999,
                  }}
               />

               {/* Animated tracing beam */}
               <motion.div
                  style={{
                     position: "absolute",
                     left: 0,
                     top: 0,
                     width: 2,
                     height: beamHeight,
                     background:
                        "linear-gradient(to bottom, var(--accent-primary), var(--accent-teal))",
                     boxShadow: "0 0 8px rgba(139, 92, 246, 0.6), 0 0 20px rgba(139, 92, 246, 0.2)",
                     transformOrigin: "top",
                     borderRadius: 999,
                  }}
               />

               {TIMELINE.map((item, i) => (
                  <TimelineItem
                     key={i}
                     item={item}
                     index={i}
                  />
               ))}
            </div>
         </div>
      </section>
   );
}
