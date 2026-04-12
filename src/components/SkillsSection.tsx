"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SKILL_TAGS = [
  { name: "JavaScript", icon: "⚡", color: "#f7df1e" },
  { name: "TypeScript", icon: "🔷", color: "#3178c6" },
  { name: "Python", icon: "🐍", color: "#3776ab" },
  { name: "C", icon: "⚙️", color: "#a8b9cc" },
  { name: "React", icon: "⚛️", color: "#61dafb" },
  { name: "Next.js", icon: "▲", color: "#ffffff" },
  { name: "Tailwind CSS", icon: "🎨", color: "#38bdf8" },
  { name: "Node.js", icon: "🟢", color: "#68a063" },
  { name: "Express.js", icon: "🚀", color: "#fff" },
  { name: "PHP", icon: "🐘", color: "#777bb4" },
  { name: "MongoDB", icon: "🍃", color: "#4db33d" },
  { name: "MySQL", icon: "🗄️", color: "#4479a1" },
  { name: "Blockchain", icon: "⛓", color: "#f59e0b" },
  { name: "Solidity", icon: "🔐", color: "#627eea" },
  { name: "AI / ML", icon: "🤖", color: "#ec4899" },
  { name: "OCR", icon: "👁", color: "#10b981" },
  { name: "REST APIs", icon: "🔗", color: "#6366f1" },
  { name: "Git", icon: "🌿", color: "#f05032" },
  { name: "Docker", icon: "🐳", color: "#2496ed" },
  { name: "JWT Auth", icon: "🔑", color: "#f59e0b" },
  { name: "Web3.js", icon: "🌐", color: "#f16822" },
  { name: "Three.js", icon: "🎲", color: "#ffffff" },
  { name: "Framer Motion", icon: "🎬", color: "#bb4bff" },
];

const CATEGORIES = [
  {
    label: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"],
    icon: "🖥️",
    color: "#6366f1",
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "PHP", "Python", "REST APIs", "JWT Auth"],
    icon: "⚙️",
    color: "#22d3ee",
  },
  {
    label: "Database",
    items: ["MongoDB", "MySQL"],
    icon: "🗄️",
    color: "#10b981",
  },
  {
    label: "Specialties",
    items: ["Blockchain", "Solidity", "Web3.js", "AI / ML", "OCR"],
    icon: "✨",
    color: "#f59e0b",
  },
  {
    label: "Tools",
    items: ["Git", "Docker", "C"],
    icon: "🔧",
    color: "#8b5cf6",
  },
];

// Extracted to avoid hooks-in-loop
function FloatingTag({
  name,
  icon,
  color,
  delay,
  animIndex,
}: {
  name: string;
  icon: string;
  color: string;
  delay: number;
  animIndex: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08, y: -4 }}
      className="glass"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.5rem 1rem",
        borderRadius: 999,
        cursor: "default",
        borderColor: `${color}30`,
      }}
    >
      <span style={{ fontSize: "0.9rem" }}>{icon}</span>
      <span
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "0.8rem",
          fontWeight: 500,
          color: "var(--text-primary)",
        }}
      >
        {name}
      </span>
    </motion.div>
  );
}

// Extracted to avoid hooks-in-loop
function CategoryCard({
  cat,
  index,
}: {
  cat: (typeof CATEGORIES)[0];
  index: number;
}) {
  const catRef = useRef<HTMLDivElement>(null);
  const catInView = useInView(catRef, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={catRef}
      initial={{ opacity: 0, y: 24 }}
      animate={catInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="glass"
      style={{ borderRadius: "1.25rem", padding: "1.5rem" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.6rem",
          marginBottom: "1rem",
        }}
      >
        <span style={{ fontSize: "1.3rem" }}>{cat.icon}</span>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.85rem",
            fontWeight: 700,
            color: cat.color,
            letterSpacing: "0.04em",
          }}
        >
          {cat.label}
        </span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        {cat.items.map((item) => (
          <span
            key={item}
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "0.7rem",
              padding: "0.25rem 0.6rem",
              borderRadius: "0.375rem",
              background: `${cat.color}12`,
              border: `1px solid ${cat.color}28`,
              color: cat.color,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="skills" style={{ position: "relative" }}>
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
            &gt; skills --list
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Tech <span className="gradient-text">Arsenal</span>
          </motion.h2>
        </div>

        {/* Category breakdown */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.25rem",
            marginTop: "3rem",
            marginBottom: "3rem",
          }}
        >
          {CATEGORIES.map((cat, i) => (
            <CategoryCard key={cat.label} cat={cat} index={i} />
          ))}
        </div>

        {/* Floating tags cloud */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            justifyContent: "center",
          }}
        >
          {SKILL_TAGS.map((tag, i) => (
            <FloatingTag
              key={tag.name}
              name={tag.name}
              icon={tag.icon}
              color={tag.color}
              delay={i * 0.04}
              animIndex={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
