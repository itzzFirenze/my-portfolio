"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ProfileCard from "./ProfileCard";

const SKILLS = [
   { name: "JavaScript", level: 88, color: "#f7df1e" },
   { name: "React / Next.js", level: 85, color: "#61dafb" },
   { name: "Node.js / Express", level: 82, color: "#68a063" },
   { name: "Python", level: 80, color: "#3776ab" },
   { name: "MongoDB", level: 78, color: "#4db33d" },
   { name: "PHP", level: 72, color: "#777bb4" },
   { name: "MySQL", level: 75, color: "#4479a1" },
   { name: "Tailwind CSS", level: 90, color: "#38bdf8" },
   { name: "Blockchain / Web3", level: 60, color: "#f59e0b" },
   { name: "AI / ML basics", level: 65, color: "#ec4899" },
];

function SkillBar({
   name,
   level,
   color,
   index,
}: {
   name: string;
   level: number;
   color: string;
   index: number;
}) {
   const ref = useRef<HTMLDivElement>(null);
   const inView = useInView(ref, { once: true, margin: "-60px" });

   return (
      <motion.div
         ref={ref}
         initial={{ opacity: 0, x: -24 }}
         animate={inView ? { opacity: 1, x: 0 } : {}}
         transition={{ delay: index * 0.07, duration: 0.5, ease: "easeOut" }}
      >
         <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
            <span
               style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: "var(--text-primary)",
               }}
            >
               {name}
            </span>
            <span
               style={{
                  fontFamily: "'Fira Code', monospace",
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
               }}
            >
               {level}%
            </span>
         </div>
         <div
            style={{
               height: 5,
               borderRadius: 999,
               background: "rgba(255,255,255,0.06)",
               overflow: "hidden",
            }}
         >
            <motion.div
               initial={{ width: 0 }}
               animate={inView ? { width: `${level}%` } : {}}
               transition={{ delay: index * 0.07 + 0.2, duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
               style={{
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, var(--accent-primary), ${color})`,
                  boxShadow: `0 0 8px ${color}55`,
               }}
            />
         </div>
      </motion.div>
   );
}

export default function AboutSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });

   return (
      <section id="about" style={{ position: "relative", overflow: "hidden" }}>
         {/* Top separator glow */}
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
                  transition={{ duration: 0.4 }}
               >
                  &gt; whoami
               </motion.p>
               <motion.h2
                  className="section-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1, duration: 0.5 }}
               >
                  About{" "}
                  <span className="gradient-text">Me</span>
               </motion.h2>
            </div>

            <div
               style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  gap: "3rem",
                  marginTop: "3rem",
               }}
            >
               {/* Bio */}
               <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
               >
                  {/* Avatar placeholder */}
                  <div
                     style={{
                        width: 80,
                        height: 80,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #6366f1, #22d3ee)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.8rem",
                        fontWeight: 800,
                        fontFamily: "'Space Grotesk', sans-serif",
                        color: "#fff",
                        boxShadow: "0 0 30px rgba(99,102,241,0.4)",
                        flexShrink: 0,
                     }}
                  >
                     JA
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                     <p
                        style={{
                           color: "var(--text-secondary)",
                           lineHeight: 1.8,
                           fontSize: "0.95rem",
                        }}
                     >
                        I&apos;m a <strong style={{ color: "var(--text-primary)" }}>Computer Applications graduate</strong> currently pursuing my MCA, passionate about crafting robust full-stack applications that solve real-world problems.
                     </p>
                     <p
                        style={{
                           color: "var(--text-secondary)",
                           lineHeight: 1.8,
                           fontSize: "0.95rem",
                        }}
                     >
                        From <strong style={{ color: "var(--accent-cyan)" }}>blockchain-powered DApps</strong> to <strong style={{ color: "var(--accent-primary)" }}>AI-driven systems</strong>, I love exploring the edges of technology. Internship experience at{" "}
                        <strong style={{ color: "var(--text-primary)" }}>Xmigrate</strong> sharpened my skills in real-world software delivery.
                     </p>
                     <p
                        style={{
                           color: "var(--text-secondary)",
                           lineHeight: 1.8,
                           fontSize: "0.95rem",
                        }}
                     >
                        Currently open to exciting roles where I can contribute and grow.
                     </p>
                  </div>

                  {/* Stat chips */}
                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                     {[
                        { label: "Projects", value: "4+" },
                        { label: "Internship", value: "1" },

                     ].map((stat) => (
                        <div
                           key={stat.label}
                           className="glass"
                           style={{
                              padding: "0.75rem 1.25rem",
                              borderRadius: "0.75rem",
                              display: "flex",
                              flexDirection: "column",
                              gap: "0.1rem",
                           }}
                        >
                           <span
                              className="gradient-text"
                              style={{
                                 fontSize: "1.4rem",
                                 fontWeight: 800,
                                 fontFamily: "'Space Grotesk', sans-serif",
                              }}
                           >
                              {stat.value}
                           </span>
                           <span
                              style={{
                                 fontFamily: "'Fira Code', monospace",
                                 fontSize: "0.65rem",
                                 letterSpacing: "0.1em",
                                 color: "var(--text-muted)",
                                 textTransform: "uppercase",
                              }}
                           >
                              {stat.label}
                           </span>
                        </div>
                     ))}
                  </div>
               </motion.div>

               {/* Skills */}
               <div style={{ display: "none" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                     <h3
                        style={{
                           fontFamily: "'Space Grotesk', sans-serif",
                           fontSize: "0.8rem",
                           fontWeight: 600,
                           letterSpacing: "0.15em",
                           textTransform: "uppercase",
                           color: "var(--text-muted)",
                           marginBottom: "0.25rem",
                        }}
                     >
                        Technical Proficiency
                     </h3>
                     {SKILLS.map((skill, i) => (
                        <SkillBar key={skill.name} {...skill} index={i} />
                     ))}
                  </div>
               </div>

               <ProfileCard
                  name="Joel Antony"
                  title="Software Developer"
                  //   handle="itzzFirenze"
                  //   status="Open to Work"
                  //   contactText="Contact Me"
                  avatarUrl="/images/profilenew.png"
                  imageOffsetY={-70}
                  showUserInfo={false}
                  enableTilt={true}
                  enableMobileTilt={false}
                  onContactClick={() => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                  behindGlowColor="rgba(125, 190, 255, 0.67)"
                  behindGlowEnabled
                  innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
               />
            </div>
         </div>
      </section>
   );
}
