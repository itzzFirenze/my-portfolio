"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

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
   },
   {
      period: "06/11/2023 - 28/02/2024",
      role: "Software Development Intern",
      company: "Xmigrate",
      type: "Internship",
      desc: "Worked on developing a responsive company website for Xmigrate using Next.js and Tailwind CSS. Built modern UI components to showcase services and company information, ensuring clean design and smooth user experience.",
      tags: ["Next.js", "TailwindCSS"],
      icon: Briefcase,
   },
   {
      period: "2022 – 2024",
      role: "Bachelors of Computer Application",
      company: "Mar Augusthinos College, Ramapuram",
      type: "Education",
      desc: "Graduated with a Bachelor of Computer Applications from Mahatma Gandhi University. Developed a solid foundation in data structures, algorithms, DBMS, and web development. Completed academic projects such as a Student Management System and Pharmacy Management System, focusing on practical implementation and problem-solving.",
      tags: ["DSA", "DBMS", "SQL", "Web Development", "OOP"],
      icon: GraduationCap,
   },
];

// Extracted as a separate named component so hooks can be used legally
function TimelineItem({
   item,
   index,
   isLast,
}: {
   item: (typeof TIMELINE)[0];
   index: number;
   isLast: boolean;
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
            marginBottom: !isLast ? "2.5rem" : 0,
         }}
      >
         {/* Timeline dot */}
         <div
            style={{
               position: "absolute",
               left: "calc(-2rem - 7px)",
               top: "1.25rem",
               width: 14,
               height: 14,
               borderRadius: "50%",
               background: "var(--accent-primary)",
               border: "3px solid var(--bg-primary)",
               boxShadow: "0 0 12px rgba(99,102,241,0.6)",
            }}
         />

         {/* Card */}
         <div
            className="glass"
            style={{
               borderRadius: "1.25rem",
               padding: "1.75rem",
               transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
               (e.currentTarget as HTMLElement).style.transform = "translateX(8px)";
               (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 24px 48px rgba(0,0,0,0.4), 0 0 30px rgba(99,102,241,0.1)";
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
                  <span style={{ fontSize: "1.5rem", display: "flex", alignItems: "center" }}>
                     <Icon size={24} />
                  </span>
                  <div>
                     <h3
                        style={{
                           fontFamily: "'Space Grotesk', sans-serif",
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
                           fontSize: "0.85rem",
                           color: "var(--accent-cyan)",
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
                  <span
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.72rem",
                        color: "var(--text-muted)",
                        letterSpacing: "0.05em",
                     }}
                  >
                     {item.period}
                  </span>
                  <span
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.62rem",
                        padding: "0.2rem 0.55rem",
                        borderRadius: 999,
                        background: "rgba(99,102,241,0.12)",
                        border: "1px solid rgba(99,102,241,0.2)",
                        color: "var(--accent-primary)",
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
                  fontSize: "0.875rem",
                  lineHeight: 1.7,
                  marginBottom: "1rem",
               }}
            >
               {item.desc}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
               {item.tags.map((t) => (
                  <span
                     key={t}
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.62rem",
                        padding: "0.2rem 0.55rem",
                        borderRadius: "0.25rem",
                        background: "rgba(34,211,238,0.07)",
                        border: "1px solid rgba(34,211,238,0.15)",
                        color: "var(--accent-cyan)",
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

   return (
      <section id="experience" style={{ position: "relative" }}>
         <div
            style={{
               position: "absolute",
               top: 0,
               left: "50%",
               transform: "translateX(-50%)",
               width: "60%",
               height: 1,
               background:
                  "linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)",
            }}
         />
         <div className="section">
            <div ref={titleRef}>
               <motion.p
                  className="section-tag"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
               >
                  &gt; cat experience.log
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
               style={{
                  position: "relative",
                  marginTop: "3rem",
                  paddingLeft: "2rem",
               }}
            >
               {/* Vertical timeline line */}
               <div
                  style={{
                     position: "absolute",
                     left: 0,
                     top: 0,
                     bottom: 0,
                     width: 2,
                     background:
                        "linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary), rgba(99,102,241,0.1))",
                  }}
               />

               {TIMELINE.map((item, i) => (
                  <TimelineItem
                     key={i}
                     item={item}
                     index={i}
                     isLast={i === TIMELINE.length - 1}
                  />
               ))}
            </div>
         </div>
      </section>
   );
}
