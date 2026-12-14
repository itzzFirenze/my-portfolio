"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const NAV_LINKS = [
   { label: "about", file: "about.tsx", href: "#about" },
   { label: "projects", file: "projects.tsx", href: "#projects" },
   { label: "experience", file: "experience.log", href: "#experience" },
   { label: "skills", file: "skills.json", href: "#skills" },
   { label: "contact", file: "contact.tsx", href: "#contact" },
];

export default function Navbar() {
   const [scrolled, setScrolled] = useState(false);
   const [menuOpen, setMenuOpen] = useState(false);
   const [activeSection, setActiveSection] = useState("");
   const [isMobile, setIsMobile] = useState(false);
   const [clock, setClock] = useState("");

   useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 40);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
   }, []);

   useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 1024);
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
   }, []);

   // live UTC-ish clock — reinforces the "workspace, not a landing page" idea
   useEffect(() => {
      const tick = () => {
         const d = new Date();
         setClock(d.toTimeString().slice(0, 8));
      };
      tick();
      const id = setInterval(tick, 1000);
      return () => clearInterval(id);
   }, []);

   useEffect(() => {
      const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
      const getActive = () => {
         const scrollY = window.scrollY + 120;
         let current = ids[0];
         for (const id of ids) {
            const el = document.getElementById(id);
            if (el && el.offsetTop <= scrollY) current = id;
         }
         setActiveSection(current);
      };
      window.addEventListener("scroll", getActive, { passive: true });
      getActive();
      return () => window.removeEventListener("scroll", getActive);
   }, []);

   useEffect(() => {
      if (!menuOpen) return;
      document.body.style.overflow = "hidden";
      return () => {
         document.body.style.overflow = "";
      };
   }, [menuOpen]);

   const scrollToSection = useCallback((href: string) => {
      document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
   }, []);

   return (
      <>
         <motion.nav
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
               position: "fixed",
               top: 0,
               left: 0,
               right: 0,
               zIndex: 1000,
               background: scrolled ? "rgba(13, 15, 18, 0.92)" : "rgba(13, 15, 18, 0.55)",
               backdropFilter: "blur(10px)",
               WebkitBackdropFilter: "blur(10px)",
               borderBottom: `1px solid ${scrolled ? "var(--hairline-strong)" : "var(--hairline)"}`,
               transition: "all 0.3s ease",
            }}
         >
            <div
               style={{
                  maxWidth: 1180,
                  margin: "0 auto",
                  padding: "0 1.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  height: 52,
               }}
            >
               {/* Logo — reads like a window title */}
               <Link
                  href="#hero"
                  style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.6rem" }}
                  onClick={(e) => {
                     e.preventDefault();
                     document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
                  }}
               >
                  <div style={{ display: "flex", gap: 5 }}>
                     <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-red)" }} />
                     <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-primary)" }} />
                     <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-teal)" }} />
                  </div>
                  <span
                     className="mono-label"
                     style={{ color: "var(--text-secondary)", fontSize: "0.75rem" }}
                  >
                     joel@portfolio ~
                  </span>
               </Link>

               {/* Desktop nav — file tabs */}
               {!isMobile && (
                  <ul style={{ display: "flex", listStyle: "none", alignItems: "stretch", gap: 0, height: "100%" }}>
                     {NAV_LINKS.map((link) => {
                        const isActive = activeSection === link.href.replace("#", "");
                        return (
                           <li key={link.href} style={{ display: "flex", alignItems: "center" }}>
                              <a
                                 href={link.href}
                                 onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(link.href);
                                 }}
                                 style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.78rem",
                                    color: isActive ? "var(--accent-primary)" : "var(--text-secondary)",
                                    textDecoration: "none",
                                    padding: "0 1rem",
                                    height: 52,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.4rem",
                                    borderBottom: `2px solid ${isActive ? "var(--accent-primary)" : "transparent"}`,
                                    transition: "color 0.2s ease, border-color 0.2s ease",
                                 }}
                                 onMouseEnter={(e) => {
                                    if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
                                 }}
                                 onMouseLeave={(e) => {
                                    if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                                 }}
                              >
                                 {link.file}
                                 {isActive && (
                                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent-primary)" }} />
                                 )}
                              </a>
                           </li>
                        );
                     })}
                  </ul>
               )}

               {/* Right side — clock + CTA (desktop) */}
               {!isMobile && (
                  <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
                     <span className="mono-label" style={{ fontVariantNumeric: "tabular-nums" }}>
                        {clock || "00:00:00"}
                     </span>
                     <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection("#contact"); }} className="btn-solid" style={{ padding: "0.5rem 1.1rem", fontSize: "0.75rem" }}>
                        Hire me
                     </a>
                  </div>
               )}

               {/* Hamburger — mobile */}
               {isMobile && (
                  <button
                     onClick={() => setMenuOpen((o) => !o)}
                     aria-label="Toggle menu"
                     style={{
                        background: "none",
                        border: "1px solid var(--hairline-strong)",
                        borderRadius: 4,
                        cursor: "pointer",
                        width: 40,
                        height: 40,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 4,
                     }}
                  >
                     {[0, 1, 2].map((i) => (
                        <span
                           key={i}
                           style={{
                              display: "block",
                              width: 14,
                              height: 1.5,
                              background: menuOpen ? "var(--accent-primary)" : "var(--text-primary)",
                              transition: "transform 0.3s ease, opacity 0.3s ease",
                              transform: menuOpen
                                 ? i === 0
                                    ? "translateY(5.5px) rotate(45deg)"
                                    : i === 1
                                       ? "scaleX(0)"
                                       : "translateY(-5.5px) rotate(-45deg)"
                                 : "none",
                              opacity: menuOpen && i === 1 ? 0 : 1,
                           }}
                        />
                     ))}
                  </button>
               )}
            </div>
         </motion.nav>

         {/* Mobile menu */}
         <AnimatePresence>
            {menuOpen && (
               <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{
                     position: "fixed",
                     inset: 0,
                     zIndex: 999,
                     background: "rgba(13, 15, 18, 0.98)",
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                  }}
               >
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-start", padding: "0 1.5rem", maxWidth: "100%" }}>
                     {NAV_LINKS.map((link, idx) => (
                        <motion.li
                           key={link.href}
                           initial={{ opacity: 0, x: -20 }}
                           animate={{ opacity: 1, x: 0 }}
                           exit={{ opacity: 0, x: -20 }}
                           transition={{ delay: idx * 0.06, duration: 0.35 }}
                        >
                           <a
                              href={link.href}
                              onClick={(e) => {
                                 e.preventDefault();
                                 scrollToSection(link.href);
                                 setMenuOpen(false);
                              }}
                              style={{
                                 fontFamily: "var(--font-mono)",
                                 fontSize: "1.6rem",
                                 color: activeSection === link.href.replace("#", "") ? "var(--accent-primary)" : "var(--text-primary)",
                                 textDecoration: "none",
                                 display: "flex",
                                 alignItems: "baseline",
                                 gap: "0.75rem",
                              }}
                           >
                              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>0{idx + 1}</span>
                              {link.file}
                           </a>
                        </motion.li>
                     ))}
                     <motion.li
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: NAV_LINKS.length * 0.06 + 0.1 }}
                        style={{ marginTop: "1.5rem" }}
                     >
                        <a
                           href="#contact"
                           onClick={(e) => {
                              e.preventDefault();
                              scrollToSection("#contact");
                              setMenuOpen(false);
                           }}
                           className="btn-solid"
                        >
                           Hire me
                        </a>
                     </motion.li>
                  </ul>
               </motion.div>
            )}
         </AnimatePresence>
      </>
   );
}