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
      accentColor: "var(--accent-secondary)",
   },
];

function TimelineItem({ item, index }: { item: (typeof TIMELINE)[0]; index: number }) {
   const ref = useRef<HTMLDivElement>(null);
   const inView = useInView(ref, { once: true, margin: "-60px" });
   const Icon = item.icon as React.ElementType;

   return (
      <motion.div
         ref={ref}
         initial={{ opacity: 0, x: -24 }}
         animate={inView ? { opacity: 1, x: 0 } : {}}
         transition={{ delay: index * 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
         style={{ position: "relative", marginBottom: "1.75rem" }}
      >
         <div
            style={{
               position: "absolute",
               left: "calc(-2rem - 5px)",
               top: "1.6rem",
               width: 10,
               height: 10,
               borderRadius: "50%",
               background: "var(--bg-primary)",
               border: `2px solid ${item.accentColor}`,
               boxShadow: `0 0 10px ${item.accentColor}`,
            }}
         />

         <div className="panel panel-hover" style={{ borderRadius: "var(--radius-md)", overflow: "hidden" }}>
            <div
               style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.75rem 1.25rem",
                  borderBottom: "1px solid var(--hairline)",
                  background: "var(--bg-secondary)",
                  flexWrap: "wrap",
                  gap: "0.5rem",
               }}
            >
               <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <Icon size={15} style={{ color: item.accentColor }} />
                  <span className="mono-label" style={{ color: item.accentColor, textTransform: "uppercase" }}>
                     {item.type}
                  </span>
               </div>
               <span className="mono-label" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {item.period}
               </span>
            </div>

            <div style={{ padding: "1.5rem" }}>
               <h3
                  style={{
                     fontFamily: "var(--font-display)",
                     fontSize: "1.05rem",
                     fontWeight: 700,
                     textTransform: "uppercase",
                     marginBottom: "0.15rem",
                  }}
               >
                  {item.role}
               </h3>
               <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: item.accentColor, marginBottom: "0.9rem" }}>
                  {item.company}
               </p>
               <p style={{ color: "var(--text-secondary)", fontSize: "0.87rem", lineHeight: 1.75, marginBottom: "1rem" }}>
                  {item.desc}
               </p>
               <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {item.tags.map((t) => (
                     <span
                        key={t}
                        className="mono-label panel-subtle"
                        style={{ padding: "0.25rem 0.6rem", borderRadius: 3, color: "var(--text-secondary)" }}
                     >
                        {t}
                     </span>
                  ))}
               </div>
            </div>
         </div>
      </motion.div>
   );
}

export default function ExperienceSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });

   const containerRef = useRef<HTMLDivElement>(null);
   const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 80%", "end 20%"] });
   const beamHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

   return (
      <section id="experience" style={{ position: "relative" }}>
         <div className="section-separator" />
         <div className="section">
            <div ref={titleRef}>
               <motion.p className="section-label" initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
                  experience
               </motion.p>
               <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
                  My <span className="gradient-text">journey</span>
               </motion.h2>
            </div>

            <div ref={containerRef} style={{ position: "relative", marginTop: "3rem", paddingLeft: "2rem" }}>
               <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 1, background: "var(--hairline)" }} />
               <motion.div
                  style={{
                     position: "absolute",
                     left: 0,
                     top: 0,
                     width: 1,
                     height: beamHeight,
                     background: "linear-gradient(to bottom, var(--accent-primary), var(--accent-teal))",
                     boxShadow: "0 0 8px rgba(255, 176, 32, 0.5)",
                     transformOrigin: "top",
                  }}
               />
               {TIMELINE.map((item, i) => (
                  <TimelineItem key={i} item={item} index={i} />
               ))}
            </div>
         </div>
      </section>
   );
}