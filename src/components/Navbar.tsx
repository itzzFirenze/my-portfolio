"use client";

import { useState, useEffect, useCallback } from "react";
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
   const [isMobile, setIsMobile] = useState(false);

   useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 40);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
   }, []);

   // Handle responsive state properly (no SSR issues)
   useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 1024);
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
   }, []);

   // Highlight active nav item based on scroll
   useEffect(() => {
      const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));

      const getActiveSection = () => {
         const scrollY = window.scrollY + 120;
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
      getActiveSection();
      return () => window.removeEventListener("scroll", getActiveSection);
   }, []);

   // Lock body scroll when mobile menu is open
   useEffect(() => {
      if (menuOpen) {
         document.body.style.overflow = "hidden";
      } else {
         document.body.style.overflow = "";
      }
      return () => {
         document.body.style.overflow = "";
      };
   }, [menuOpen]);

   const scrollToSection = useCallback((href: string) => {
      const id = href.replace("#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
   }, []);

   return (
      <>
         <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
               position: "fixed",
               top: scrolled ? "0.75rem" : "1.25rem",
               left: "50%",
               transform: "translateX(-50%)",
               zIndex: 1000,
               width: "min(92%, 900px)",
               padding: scrolled ? "0.5rem 1.5rem" : "0.6rem 1.75rem",
               borderRadius: "999px",
               background: scrolled
                  ? "rgba(12, 12, 26, 0.75)"
                  : "rgba(12, 12, 26, 0.4)",
               backdropFilter: "blur(24px)",
               WebkitBackdropFilter: "blur(24px)",
               border: scrolled
                  ? "1px solid rgba(139, 92, 246, 0.15)"
                  : "1px solid rgba(255, 255, 255, 0.05)",
               transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
               boxShadow: scrolled
                  ? "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.04)"
                  : "0 4px 16px rgba(0, 0, 0, 0.2)",
            }}
         >
            <div
               style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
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
                  <motion.span
                     className="gradient-text"
                     style={{
                        fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                        fontSize: scrolled ? "1.2rem" : "1.3rem",
                        fontWeight: 800,
                        letterSpacing: "-0.04em",
                        transition: "font-size 0.3s ease",
                     }}
                  >
                     {scrolled ? "JA" : "Joel."}
                  </motion.span>
               </Link>

               {/* Desktop nav */}
               {!isMobile && (
                  <ul
                     style={{
                        display: "flex",
                        gap: "0.25rem",
                        listStyle: "none",
                        alignItems: "center",
                        position: "relative",
                     }}
                  >
                     {NAV_LINKS.map((link) => {
                        const isActive = activeSection === link.href.replace("#", "");
                        return (
                           <li key={link.href}>
                              <a
                                 href={link.href}
                                 onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(link.href);
                                 }}
                                 style={{
                                    fontFamily: "'Space Grotesk', sans-serif",
                                    fontSize: "0.8rem",
                                    fontWeight: isActive ? 600 : 500,
                                    letterSpacing: "0.02em",
                                    color: isActive ? "#fff" : "var(--text-secondary)",
                                    textDecoration: "none",
                                    position: "relative",
                                    padding: "0.4rem 0.85rem",
                                    borderRadius: "999px",
                                    transition: "color 0.3s ease",
                                    display: "block",
                                 }}
                              >
                                 {isActive && (
                                    <motion.span
                                       layoutId="nav-pill"
                                       style={{
                                          position: "absolute",
                                          inset: 0,
                                          borderRadius: "999px",
                                          background: "rgba(139, 92, 246, 0.18)",
                                          border: "1px solid rgba(139, 92, 246, 0.25)",
                                       }}
                                       transition={{
                                          type: "spring",
                                          stiffness: 400,
                                          damping: 30,
                                       }}
                                    />
                                 )}
                                 <span style={{ position: "relative", zIndex: 1 }}>
                                    {link.label}
                                 </span>
                              </a>
                           </li>
                        );
                     })}
                  </ul>
               )}

               {/* Hire Me button - desktop */}
               {!isMobile && (
                  <a
                     href="#contact"
                     onClick={(e) => {
                        e.preventDefault();
                        scrollToSection("#contact");
                     }}
                     style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        padding: "0.45rem 1.1rem",
                        borderRadius: 999,
                        background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                        color: "#fff",
                        textDecoration: "none",
                        boxShadow: "0 4px 20px rgba(139, 92, 246, 0.3)",
                        transition: "transform 0.2s ease, box-shadow 0.2s ease",
                     }}
                     onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.transform = "scale(1.05)";
                        (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 28px rgba(139, 92, 246, 0.45)";
                     }}
                     onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.transform = "";
                        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(139, 92, 246, 0.3)";
                     }}
                  >
                     Hire Me
                  </a>
               )}

               {/* Hamburger — mobile */}
               {isMobile && (
                  <button
                     onClick={() => setMenuOpen((o) => !o)}
                     style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        flexDirection: "column",
                        gap: 5,
                        padding: 6,
                        display: "flex",
                        position: "relative",
                        zIndex: 1001,
                     }}
                     aria-label="Toggle menu"
                  >
                     {[0, 1, 2].map((i) => (
                        <span
                           key={i}
                           style={{
                              display: "block",
                              width: 20,
                              height: 1.5,
                              background: menuOpen ? "var(--accent-primary)" : "var(--text-primary)",
                              borderRadius: 999,
                              transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.3s ease, background 0.3s ease",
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

         {/* Mobile menu — full-screen frosted overlay */}
         <AnimatePresence>
            {menuOpen && (
               <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                     position: "fixed",
                     inset: 0,
                     zIndex: 999,
                     background: "rgba(6, 6, 14, 0.92)",
                     backdropFilter: "blur(32px)",
                     WebkitBackdropFilter: "blur(32px)",
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                  }}
               >
                  <ul
                     style={{
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1.5rem",
                        alignItems: "center",
                     }}
                  >
                     {NAV_LINKS.map((link, idx) => (
                        <motion.li
                           key={link.href}
                           initial={{ opacity: 0, y: 30 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: -20 }}
                           transition={{
                              delay: idx * 0.07,
                              duration: 0.4,
                              ease: [0.22, 1, 0.36, 1],
                           }}
                        >
                           <a
                              href={link.href}
                              onClick={(e) => {
                                 e.preventDefault();
                                 scrollToSection(link.href);
                                 setMenuOpen(false);
                              }}
                              style={{
                                 fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                                 fontSize: "1.8rem",
                                 fontWeight: 700,
                                 letterSpacing: "-0.02em",
                                 color:
                                    activeSection === link.href.replace("#", "")
                                       ? "var(--accent-primary)"
                                       : "var(--text-primary)",
                                 textDecoration: "none",
                                 transition: "color 0.3s ease",
                              }}
                           >
                              {link.label}
                           </a>
                        </motion.li>
                     ))}
                     <motion.li
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: NAV_LINKS.length * 0.07 + 0.1, duration: 0.4 }}
                     >
                        <a
                           href="#contact"
                           onClick={(e) => {
                              e.preventDefault();
                              scrollToSection("#contact");
                              setMenuOpen(false);
                           }}
                           style={{
                              fontFamily: "'Space Grotesk', sans-serif",
                              fontSize: "0.85rem",
                              fontWeight: 600,
                              letterSpacing: "0.1em",
                              textTransform: "uppercase",
                              padding: "0.7rem 2rem",
                              borderRadius: 999,
                              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                              color: "#fff",
                              textDecoration: "none",
                              display: "inline-block",
                              marginTop: "0.5rem",
                           }}
                        >
                           Hire Me
                        </a>
                     </motion.li>
                  </ul>
               </motion.div>
            )}
         </AnimatePresence>
      </>
   );
}
