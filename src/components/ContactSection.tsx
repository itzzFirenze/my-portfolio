"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Send, X } from "lucide-react";

const SOCIAL_LINKS = [
   {
      label: "GitHub",
      href: "https://github.com/itzzFirenze",
      icon: (
         <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
         </svg>
      ),
      color: "#fff",
   },
   {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/joel--antony/",
      icon: (
         <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
         </svg>
      ),
      color: "#60a5fa",
   },
   {
      label: "Email",
      href: "mailto:joelantony2107@gmail.com",
      icon: <Mail size={20} />,
      color: "#2dd4bf",
   },
];

export default function ContactSection() {
   const titleRef = useRef<HTMLDivElement>(null);
   const inView = useInView(titleRef, { once: true, margin: "-100px" });
   const [copied, setCopied] = useState(false);
   const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
   const [showForm, setShowForm] = useState(false);
   const [messagesSentToday, setMessagesSentToday] = useState(0);

   useEffect(() => {
      const today = new Date().toDateString();
      const storedDate = localStorage.getItem("lastMessageDate");
      const storedCount = localStorage.getItem("messageCount");
      if (storedDate === today && storedCount) {
         setMessagesSentToday(parseInt(storedCount, 10));
      } else {
         localStorage.setItem("lastMessageDate", today);
         localStorage.setItem("messageCount", "0");
      }
   }, []);

   const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (messagesSentToday >= 2) return;

      setFormStatus("submitting");
      const form = e.currentTarget;
      const data = new FormData(form);
      try {
         const response = await fetch(process.env.NEXT_PUBLIC_FORMSPREE_URL || "", {
            method: "POST",
            body: data,
            headers: {
               Accept: "application/json",
            },
         });
         if (response.ok) {
            setFormStatus("success");
            const newCount = messagesSentToday + 1;
            setMessagesSentToday(newCount);
            localStorage.setItem("messageCount", newCount.toString());
            form.reset();
            setTimeout(() => {
               setFormStatus("idle");
               setShowForm(false);
            }, 2500);
         } else {
            setFormStatus("error");
            setTimeout(() => setFormStatus("idle"), 3000);
         }
      } catch {
         setFormStatus("error");
         setTimeout(() => setFormStatus("idle"), 3000);
      }
   };

   const copyEmail = async () => {
      await navigator.clipboard.writeText("joelantony2107@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
   };

   const inputStyles: React.CSSProperties = {
      padding: "0.9rem 1.1rem",
      borderRadius: "0.875rem",
      background: "rgba(255, 255, 255, 0.03)",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      color: "#fff",
      fontFamily: "'Space Grotesk', sans-serif",
      fontSize: "0.9rem",
      outline: "none",
      width: "100%",
      transition: "border-color 0.3s ease, box-shadow 0.3s ease",
   };

   return (
      <section id="contact" style={{ position: "relative" }}>
         <div className="section-separator" />

         {/* Background glow */}
         <div
            style={{
               position: "absolute",
               bottom: 0,
               left: "50%",
               transform: "translateX(-50%)",
               width: 600,
               height: 400,
               background: "radial-gradient(ellipse, rgba(139, 92, 246, 0.08) 0%, transparent 70%)",
               pointerEvents: "none",
            }}
         />

         <div className="section">
            {/* Large CTA heading */}
            <div ref={titleRef} style={{ textAlign: "center" }}>
               <motion.p
                  className="section-label"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  style={{ justifyContent: "center" }}
               >
                  Contact
               </motion.p>
               <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 }}
                  style={{
                     fontFamily: "'Syne', 'Space Grotesk', sans-serif",
                     fontSize: "clamp(2rem, 5vw, 3.5rem)",
                     fontWeight: 800,
                     lineHeight: 1.1,
                     letterSpacing: "-0.03em",
                     textAlign: "center",
                  }}
               >
                  Let&apos;s build something{" "}
                  <span className="gradient-text">amazing</span>{" "}
                  together
               </motion.h2>
               <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}
                  style={{
                     color: "var(--text-secondary)",
                     marginTop: "1rem",
                     fontSize: "0.92rem",
                     maxWidth: 500,
                     margin: "1rem auto 0",
                     lineHeight: 1.7,
                  }}
               >
                  I&apos;m currently open to internships, full-time roles, and interesting freelance projects. Drop me a message!
               </motion.p>
            </div>

            {/* Contact card */}
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={inView ? { opacity: 1, y: 0 } : {}}
               transition={{ delay: 0.3, duration: 0.6 }}
               className="glass-heavy"
               style={{
                  maxWidth: 600,
                  margin: "3rem auto 0",
                  borderRadius: "2rem",
                  padding: "2.5rem",
                  textAlign: "center",
               }}
            >
               {/* Email */}
               <div style={{ marginBottom: "2rem" }}>
                  <p
                     style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "0.65rem",
                        letterSpacing: "0.2em",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        marginBottom: "0.5rem",
                     }}
                  >
                     Primary Contact
                  </p>
                  <div
                     style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.75rem",
                        flexWrap: "wrap",
                     }}
                  >
                     <a
                        href="mailto:joelantony2107@gmail.com"
                        style={{
                           fontFamily: "'Space Grotesk', sans-serif",
                           fontSize: "1.05rem",
                           fontWeight: 600,
                           color: "var(--accent-teal)",
                           textDecoration: "none",
                           transition: "opacity 0.2s",
                        }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.7")}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
                     >
                        joelantony2107@gmail.com
                     </a>
                     <button
                        onClick={copyEmail}
                        title="Copy email"
                        className="glass-subtle"
                        style={{
                           borderRadius: "0.5rem",
                           padding: "0.25rem 0.6rem",
                           cursor: "pointer",
                           color: copied ? "#2dd4bf" : "var(--text-muted)",
                           fontFamily: "'Fira Code', monospace",
                           fontSize: "0.62rem",
                           transition: "all 0.2s ease",
                           letterSpacing: "0.05em",
                           background: copied ? "rgba(45, 212, 191, 0.15)" : undefined,
                           borderColor: copied ? "rgba(45, 212, 191, 0.3)" : undefined,
                        }}
                     >
                        {copied ? "✓ Copied!" : "Copy"}
                     </button>
                  </div>
               </div>

               {/* Contact Form or CTA Button */}
               {!showForm ? (
                  <button
                     onClick={() => setShowForm(true)}
                     disabled={messagesSentToday >= 2}
                     className="magnetic-btn gradient-border"
                     style={{
                        display: "inline-flex",
                        padding: "0.9rem 2.5rem",
                        borderRadius: 999,
                        background: messagesSentToday >= 2 ? "rgba(255,255,255,0.04)" : "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                        color: messagesSentToday >= 2 ? "var(--text-muted)" : "#fff",
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 700,
                        fontSize: "0.88rem",
                        border: "none",
                        cursor: messagesSentToday >= 2 ? "not-allowed" : "pointer",
                        marginBottom: "2rem",
                        boxShadow: messagesSentToday >= 2 ? "none" : "0 8px 32px rgba(139, 92, 246, 0.4)",
                        transition: "transform 0.25s ease, box-shadow 0.25s ease",
                     }}
                     onMouseEnter={(e) => {
                        if (messagesSentToday < 2) {
                           (e.currentTarget as HTMLElement).style.transform = "translateY(-3px) scale(1.03)";
                           (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 48px rgba(139, 92, 246, 0.55)";
                        }
                     }}
                     onMouseLeave={(e) => {
                        if (messagesSentToday < 2) {
                           (e.currentTarget as HTMLElement).style.transform = "";
                           (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(139, 92, 246, 0.4)";
                        }
                     }}
                  >
                     <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        {messagesSentToday >= 2 ? "Daily Limit Reached" : "Send me a Message"} <Send size={16} />
                     </span>
                  </button>
               ) : (
                  <form
                     onSubmit={handleFormSubmit}
                     style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1.25rem",
                        marginBottom: "2rem",
                        textAlign: "left",
                     }}
                  >
                     <div style={{ display: "flex", gap: "1rem" }}>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                           <label htmlFor="name" style={{ fontSize: "0.82rem", color: "var(--text-secondary)", fontFamily: "'Space Grotesk', sans-serif" }}>Name</label>
                           <input
                              type="text"
                              id="name"
                              name="name"
                              required
                              style={inputStyles}
                              onFocus={(e) => {
                                 e.target.style.borderColor = "var(--accent-primary)";
                                 e.target.style.boxShadow = "0 0 0 3px rgba(139, 92, 246, 0.1)";
                              }}
                              onBlur={(e) => {
                                 e.target.style.borderColor = "rgba(255,255,255,0.08)";
                                 e.target.style.boxShadow = "none";
                              }}
                           />
                        </div>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                           <label htmlFor="email" style={{ fontSize: "0.82rem", color: "var(--text-secondary)", fontFamily: "'Space Grotesk', sans-serif" }}>Email</label>
                           <input
                              type="email"
                              id="email"
                              name="email"
                              required
                              style={inputStyles}
                              onFocus={(e) => {
                                 e.target.style.borderColor = "var(--accent-primary)";
                                 e.target.style.boxShadow = "0 0 0 3px rgba(139, 92, 246, 0.1)";
                              }}
                              onBlur={(e) => {
                                 e.target.style.borderColor = "rgba(255,255,255,0.08)";
                                 e.target.style.boxShadow = "none";
                              }}
                           />
                        </div>
                     </div>
                     <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label htmlFor="message" style={{ fontSize: "0.82rem", color: "var(--text-secondary)", fontFamily: "'Space Grotesk', sans-serif" }}>Message</label>
                        <textarea
                           id="message"
                           name="message"
                           rows={4}
                           required
                           style={{ ...inputStyles, resize: "none" }}
                           onFocus={(e) => {
                              e.target.style.borderColor = "var(--accent-primary)";
                              e.target.style.boxShadow = "0 0 0 3px rgba(139, 92, 246, 0.1)";
                           }}
                           onBlur={(e) => {
                              e.target.style.borderColor = "rgba(255,255,255,0.08)";
                              e.target.style.boxShadow = "none";
                           }}
                        />
                     </div>
                     <div style={{ display: "flex", gap: "1rem" }}>
                        <button
                           type="button"
                           onClick={() => setShowForm(false)}
                           className="glass"
                           style={{
                              padding: "0.875rem",
                              borderRadius: "0.875rem",
                              color: "var(--text-secondary)",
                              fontFamily: "'Space Grotesk', sans-serif",
                              fontWeight: 600,
                              fontSize: "0.88rem",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                              flex: 1,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "0.4rem",
                           }}
                           onMouseEnter={(e) => {
                              (e.currentTarget as HTMLElement).style.color = "#fff";
                           }}
                           onMouseLeave={(e) => {
                              (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                           }}
                        >
                           <X size={16} /> Cancel
                        </button>
                        <button
                           type="submit"
                           disabled={formStatus === "submitting"}
                           style={{
                              padding: "0.875rem",
                              borderRadius: "0.875rem",
                              background: formStatus === "success" ? "rgba(45, 212, 191, 0.15)" : formStatus === "error" ? "rgba(244, 63, 94, 0.15)" : "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                              color: formStatus === "success" ? "var(--accent-teal)" : formStatus === "error" ? "var(--accent-rose)" : "#fff",
                              border: formStatus === "success" ? "1px solid rgba(45, 212, 191, 0.3)" : formStatus === "error" ? "1px solid rgba(244, 63, 94, 0.3)" : "none",
                              fontFamily: "'Space Grotesk', sans-serif",
                              fontWeight: 700,
                              fontSize: "0.88rem",
                              cursor: formStatus === "submitting" ? "not-allowed" : "pointer",
                              transition: "all 0.2s ease",
                              opacity: formStatus === "submitting" ? 0.7 : 1,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "0.5rem",
                              flex: 2,
                              boxShadow: formStatus === "idle" ? "0 6px 20px rgba(139, 92, 246, 0.3)" : "none",
                           }}
                        >
                           {formStatus === "idle" && <><Send size={16} /> Send Message</>}
                           {formStatus === "submitting" && "Sending..."}
                           {formStatus === "success" && "✓ Message Sent!"}
                           {formStatus === "error" && "Failed to Send"}
                        </button>
                     </div>
                  </form>
               )}

               {/* Divider */}
               <div
                  style={{
                     height: 1,
                     background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.06), transparent)",
                     margin: "0 auto 1.75rem",
                     maxWidth: 200,
                  }}
               />

               {/* Social links */}
               <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
                  {SOCIAL_LINKS.map((link) => (
                     <motion.a
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith("mailto") ? "_self" : "_blank"}
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.1 }}
                        whileHover={{ scale: 1.1, y: -3 }}
                        className="glass gradient-border"
                        style={{
                           display: "flex",
                           alignItems: "center",
                           gap: "0.5rem",
                           padding: "0.6rem 1.15rem",
                           borderRadius: 999,
                           color: link.color,
                           textDecoration: "none",
                           fontFamily: "'Space Grotesk', sans-serif",
                           fontWeight: 600,
                           fontSize: "0.82rem",
                           transition: "box-shadow 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                           (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${link.color}25`;
                        }}
                        onMouseLeave={(e) => {
                           (e.currentTarget as HTMLElement).style.boxShadow = "";
                        }}
                     >
                        {link.icon}
                        {link.label}
                     </motion.a>
                  ))}
               </div>
            </motion.div>

            {/* Footer */}
            <motion.footer
               initial={{ opacity: 0 }}
               animate={inView ? { opacity: 1 } : {}}
               transition={{ delay: 0.6 }}
               style={{
                  textAlign: "center",
                  padding: "3rem 2rem 1rem",
                  marginTop: "3rem",
               }}
            >
               <div
                  style={{
                     height: 1,
                     background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.04), transparent)",
                     marginBottom: "2rem",
                  }}
               />
               <p
                  style={{
                     fontFamily: "'Fira Code', monospace",
                     fontSize: "0.68rem",
                     color: "var(--text-muted)",
                     letterSpacing: "0.08em",
                  }}
               >
                  Designed & built by{" "}
                  <span className="gradient-text" style={{ fontWeight: 600 }}>
                     Joel Antony
                  </span>{" "}
                  · {new Date().getFullYear()} · Made with Next.js & Framer Motion
               </p>
            </motion.footer>
         </div>
      </section>
   );
}
