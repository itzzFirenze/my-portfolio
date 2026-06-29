"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ProfileCard from "./ProfileCard";
import { GraduationCap, MapPin, Briefcase } from "lucide-react";

const STATS = [
   { label: "Projects Built", value: "5+", icon: "🚀" },
   { label: "Tech Stack", value: "12+", icon: "⚡" },
   { label: "Internship", value: "1", icon: "💼" },
];

const CURRENTLY = [
   { icon: GraduationCap, text: "Pursuing MCA", color: "var(--accent-primary)" },
   { icon: Briefcase, text: "Open to Work", color: "var(--accent-teal)" },
   { icon: MapPin, text: "India", color: "var(--accent-warm)" },
];

export default function AboutSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });

   return (
      <section id="about" style={{ position: "relative", overflow: "hidden" }}>
         <div className="section-separator" />

         <div className="section">
            <div ref={titleRef}>
               <motion.p
                  className="section-label"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4 }}
               >
                  About
               </motion.p>
               <motion.h2
                  className="section-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1, duration: 0.5 }}
               >
                  Get to know{" "}
                  <span className="gradient-text">me</span>
               </motion.h2>
            </div>

            {/* Bento Grid */}
            <div
               style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(12, 1fr)",
                  gap: "1.25rem",
                  marginTop: "3rem",
               }}
            >
               {/* Bio Card — spans 7 columns */}
               <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="glass"
                  style={{
                     gridColumn: "span 7",
                     borderRadius: "1.5rem",
                     padding: "2rem",
                     display: "flex",
                     flexDirection: "column",
                     gap: "1.25rem",
                  }}
               >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.25rem" }}>
                     <div
                        style={{
                           width: 48,
                           height: 48,
                           borderRadius: "0.75rem",
                           background: "linear-gradient(135deg, var(--accent-primary), var(--accent-teal))",
                           display: "flex",
                           alignItems: "center",
                           justifyContent: "center",
                           fontSize: "1.25rem",
                           fontWeight: 800,
                           fontFamily: "'Syne', sans-serif",
                           color: "#fff",
                           flexShrink: 0,
                        }}
                     >
                        JA
                     </div>
                     <div>
                        <h3
                           style={{
                              fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                              fontSize: "1.1rem",
                              fontWeight: 700,
                              color: "var(--text-primary)",
                           }}
                        >
                           Who am I?
                        </h3>
                     </div>
                  </div>

                  <p
                     style={{
                        color: "var(--text-secondary)",
                        lineHeight: 1.85,
                        fontSize: "0.92rem",
                     }}
                  >
                     I&apos;m a <strong style={{ color: "var(--text-primary)" }}>Computer Applications graduate</strong> currently pursuing my MCA, passionate about crafting robust full-stack applications that solve real-world problems.
                  </p>
                  <p
                     style={{
                        color: "var(--text-secondary)",
                        lineHeight: 1.85,
                        fontSize: "0.92rem",
                     }}
                  >
                     From <strong style={{ color: "var(--accent-teal)" }}>blockchain-powered DApps</strong> to <strong style={{ color: "var(--accent-primary)" }}>AI-driven systems</strong>, I love exploring the edges of technology. Internship experience at{" "}
                     <strong style={{ color: "var(--text-primary)" }}>Xmigrate</strong> sharpened my skills in real-world software delivery.
                  </p>
                  <p
                     style={{
                        color: "var(--text-secondary)",
                        lineHeight: 1.85,
                        fontSize: "0.92rem",
                     }}
                  >
                     Currently open to exciting roles where I can contribute and grow.
                  </p>
               </motion.div>

               {/* Profile Card — spans 5 columns */}
               <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.35, duration: 0.6 }}
                  style={{
                     gridColumn: "span 5",
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                  }}
               >
                  <ProfileCard
                     name="Joel Antony"
                     title="Software Developer"
                     avatarUrl="/images/profilenew.png"
                     imageOffsetY={-70}
                     showUserInfo={false}
                     enableTilt={true}
                     enableMobileTilt={false}
                     onContactClick={() => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                     behindGlowColor="rgba(139, 92, 246, 0.5)"
                     behindGlowEnabled
                     innerGradient="linear-gradient(145deg, #2a1a4e8c 0%, #2dd4bf33 100%)"
                  />
               </motion.div>

               {/* Stats Cards — span 4 each */}
               {STATS.map((stat, i) => (
                  <motion.div
                     key={stat.label}
                     initial={{ opacity: 0, y: 20 }}
                     animate={inView ? { opacity: 1, y: 0 } : {}}
                     transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                     className="glass gradient-border"
                     style={{
                        gridColumn: "span 4",
                        borderRadius: "1.25rem",
                        padding: "1.5rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.5rem",
                        textAlign: "center",
                        alignItems: "center",
                        transition: "transform 0.3s ease",
                        cursor: "default",
                     }}
                     onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                     }}
                     onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.transform = "";
                     }}
                  >
                     <span style={{ fontSize: "1.5rem" }}>{stat.icon}</span>
                     <span
                        className="gradient-text"
                        style={{
                           fontSize: "1.8rem",
                           fontWeight: 800,
                           fontFamily: "'Syne', sans-serif",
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
                  </motion.div>
               ))}

               {/* Currently Card — spans full width */}
               <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="glass-subtle"
                  style={{
                     gridColumn: "span 12",
                     borderRadius: "1rem",
                     padding: "1.25rem 1.75rem",
                     display: "flex",
                     gap: "2rem",
                     flexWrap: "wrap",
                     alignItems: "center",
                     justifyContent: "center",
                  }}
               >
                  {CURRENTLY.map((item) => {
                     const Icon = item.icon;
                     return (
                        <div
                           key={item.text}
                           style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                              color: item.color,
                           }}
                        >
                           <Icon size={16} />
                           <span
                              style={{
                                 fontFamily: "'Space Grotesk', sans-serif",
                                 fontSize: "0.85rem",
                                 fontWeight: 500,
                              }}
                           >
                              {item.text}
                           </span>
                        </div>
                     );
                  })}
               </motion.div>
            </div>
         </div>

         {/* Responsive override for mobile */}
         <style jsx>{`
            @media (max-width: 768px) {
               div[style*="grid-template-columns: repeat(12"] {
                  grid-template-columns: 1fr !important;
               }
               div[style*="grid-column: span 7"],
               div[style*="grid-column: span 5"],
               div[style*="grid-column: span 4"],
               div[style*="grid-column: span 12"] {
                  grid-column: span 1 !important;
               }
            }
         `}</style>
      </section>
   );
}
