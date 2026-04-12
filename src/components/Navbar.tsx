"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const NAV_LINKS = [
   { label: "About", href: "#about" },
   { label: "Projects", href: "#projects" },
   { label: "Experience", href: "#experience" },
   { label: "Skills", href: "#skills" },
   { label: "Contact", href: "#contact" },
];

export default function Navbar() {
   const [scrolled, setScrolled] = useState(false);
   const [menuOpen, setMenuOpen] = useState(false);
   const [activeSection, setActiveSection] = useState("");

   useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 40);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
   }, []);

   // Highlight active nav item based on scroll
   useEffect(() => {
      const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));

      const getActiveSection = () => {
         const scrollY = window.scrollY + 120; // offset for navbar height

         let current = ids[0];

         for (const id of ids) {
            const el = document.getElementById(id);
            if (!el) continue;
            if (el.offsetTop <= scrollY) {
               current = id;
            }
         }

         setActiveSection(current);
      };

      window.addEventListener("scroll", getActiveSection, { passive: true });
      getActiveSection(); // run on mount too

      return () => window.removeEventListener("scroll", getActiveSection);
   }, []);

   return (
      <>
         <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
               position: "fixed",
               top: 0,
               left: 0,
               right: 0,
               zIndex: 1000,
               padding: scrolled ? "0.75rem 2rem" : "1.25rem 2rem",
               transition: "padding 0.3s ease, background 0.3s ease",
               background: scrolled
                  ? "rgba(5,5,8,0.85)"
                  : "transparent",
               backdropFilter: scrolled ? "blur(20px)" : "none",
               borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
            }}
         >
            <div
               style={{
                  maxWidth: 1200,
                  margin: "0 auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  position: "relative",
               }}
            >
               {/* Logo */}
               <Link
                  href="#hero"
                  style={{ textDecoration: "none" }}
                  onClick={(e) => {
                     e.preventDefault();
                     document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
                  }}
               >
                  <span
                     className="gradient-text"
                     style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "1.4rem",
                        fontWeight: 800,
                        letterSpacing: "-0.04em",
                     }}
                  >
                     JA
                  </span>
               </Link>

               {/* Desktop nav */}
               <ul
                  style={{
                     display: "flex",
                     gap: "2rem",
                     listStyle: "none",
                     alignItems: "center",
                     position: "absolute",
                     left: "50%",
                     transform: "translateX(-50%)",
                  }}
                  className="hidden lg:flex"
               >
                  {NAV_LINKS.map((link) => (
                     <li key={link.href}>
                        <a
                           href={link.href}
                           onClick={(e) => {
                              e.preventDefault();
                              document
                                 .querySelector(link.href)
                                 ?.scrollIntoView({ behavior: "smooth" });
                           }}
                           style={{
                              fontFamily: "'Space Grotesk', sans-serif",
                              fontSize: "0.85rem",
                              fontWeight: 500,
                              letterSpacing: "0.02em",
                              color:
                                 activeSection === link.href.replace("#", "")
                                    ? "var(--accent-cyan)"
                                    : "var(--text-secondary)",
                              textDecoration: "none",
                              transition: "color 0.2s ease",
                              position: "relative",
                              padding: "0.25rem 0",
                           }}
                           className="nav-link"
                        >
                           {link.label}
                           {activeSection === link.href.replace("#", "") && (
                              <motion.span
                                 layoutId="nav-active"
                                 style={{
                                    position: "absolute",
                                    bottom: -2,
                                    left: 0,
                                    right: 0,
                                    height: 1.5,
                                    background: "var(--accent-cyan)",
                                    borderRadius: 999,
                                 }}
                              />
                           )}
                        </a>
                     </li>
                  ))}
               </ul>

               {/* Right section - Hire Me */}
               <a
                  href="#contact"
                  onClick={(e) => {
                     e.preventDefault();
                     document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="magnetic-btn hidden lg:block"
                  style={{
                     fontFamily: "'Space Grotesk', sans-serif",
                     fontSize: "0.8rem",
                     fontWeight: 600,
                     letterSpacing: "0.05em",
                     padding: "0.5rem 1.25rem",
                     borderRadius: 999,
                     background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                     color: "#fff",
                     textDecoration: "none",
                     boxShadow: "0 4px 20px rgba(99,102,241,0.35)",
                     transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  }}
               >
                  Hire Me
               </a>

               {/* Hamburger - mobile only, rendered only on small screens */}
               {typeof window !== "undefined" && window.innerWidth < 1024 && (
                  <button
                     onClick={() => setMenuOpen((o) => !o)}
                     style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        flexDirection: "column",
                        gap: 5,
                        padding: 4,
                        display: "flex",
                     }}
                     aria-label="Toggle menu"
                  >
                     {[0, 1, 2].map((i) => (
                        <span
                           key={i}
                           style={{
                              display: "block",
                              width: 22,
                              height: 1.5,
                              background: "var(--text-primary)",
                              borderRadius: 999,
                              transition: "transform 0.3s ease, opacity 0.3s ease",
                              transform:
                                 menuOpen
                                    ? i === 0
                                       ? "translateY(6.5px) rotate(45deg)"
                                       : i === 1
                                          ? "scaleX(0)"
                                          : "translateY(-6.5px) rotate(-45deg)"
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
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  style={{
                     position: "fixed",
                     top: 60,
                     left: 0,
                     right: 0,
                     zIndex: 999,
                     background: "rgba(5,5,8,0.97)",
                     backdropFilter: "blur(24px)",
                     borderBottom: "1px solid rgba(255,255,255,0.06)",
                     padding: "1.5rem 2rem",
                  }}
               >
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                     {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                           <a
                              href={link.href}
                              onClick={(e) => {
                                 e.preventDefault();
                                 document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                                 setMenuOpen(false);
                              }}
                              style={{
                                 fontFamily: "'Space Grotesk', sans-serif",
                                 fontSize: "1.1rem",
                                 fontWeight: 600,
                                 color:
                                    activeSection === link.href.replace("#", "")
                                       ? "var(--accent-cyan)"
                                       : "var(--text-primary)",
                                 textDecoration: "none",
                              }}
                           >
                              {link.label}
                           </a>
                        </li>
                     ))}
                  </ul>
               </motion.div>
            )}
         </AnimatePresence>
      </>
   );
}
