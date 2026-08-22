"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Send, X } from "lucide-react";

const SOCIAL_LINKS = [
   {
      label: "GitHub",
      href: "https://github.com/itzzFirenze",
      icon: (
         <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
         </svg>
      ),
      color: "var(--text-primary)",
   },
   {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/joel--antony/",
      icon: (
         <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
         </svg>
      ),
      color: "var(--accent-teal)",
   },
   {
      label: "Email",
      href: "mailto:joelantony2107@gmail.com",
      icon: <Mail size={16} />,
      color: "var(--accent-primary)",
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
            headers: { Accept: "application/json" },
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
      padding: "0.8rem 1rem",
      borderRadius: "var(--radius-sm)",
      background: "var(--bg-secondary)",
      border: "1px solid var(--hairline-strong)",
      color: "var(--text-primary)",
      fontFamily: "var(--font-mono)",
      fontSize: "0.85rem",
      outline: "none",
      width: "100%",
      transition: "border-color 0.2s ease",
   };

   const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.target.style.borderColor = "var(--accent-primary)";
   };
   const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.target.style.borderColor = "var(--hairline-strong)";
   };

   return (
      <section id="contact" style={{ position: "relative" }}>
         <div className="section-separator" />
         <div className="section">
            <div ref={titleRef} style={{ textAlign: "center" }}>
               <motion.p className="section-label" style={{ justifyContent: "center" }} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
                  contact
               </motion.p>
               <motion.h2
                  className="section-title"
                  style={{ textAlign: "center" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 }}
               >
                  Let&apos;s build something <span className="gradient-text">amazing</span>
               </motion.h2>
               <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}
                  style={{ color: "var(--text-secondary)", marginTop: "1rem", fontSize: "0.92rem", maxWidth: 500, margin: "1rem auto 0", lineHeight: 1.7 }}
               >
                  I&apos;m currently open to internships, full-time roles, and interesting freelance projects. Drop me a message!
               </motion.p>
            </div>

            {/* Terminal-style contact card */}
            <motion.div
               initial={{ opacity: 0, y: 24 }}
               animate={inView ? { opacity: 1, y: 0 } : {}}
               transition={{ delay: 0.3, duration: 0.5 }}
               className="panel"
               style={{ maxWidth: 560, margin: "3rem auto 0", borderRadius: "var(--radius-md)", overflow: "hidden" }}
            >
               <div
                  style={{
                     display: "flex",
                     alignItems: "center",
                     gap: "0.6rem",
                     padding: "0.75rem 1.25rem",
                     borderBottom: "1px solid var(--hairline)",
                     background: "var(--bg-secondary)",
                  }}
               >
                  <div style={{ display: "flex", gap: 5 }}>
                     <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-red)" }} />
                     <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-primary)" }} />
                     <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-teal)" }} />
                  </div>
                  <span className="mono-label">compose_message.sh</span>
               </div>

               <div style={{ padding: "2.25rem", textAlign: "center" }}>
                  <div style={{ marginBottom: "1.75rem" }}>
                     <p className="mono-label" style={{ marginBottom: "0.5rem" }}>
                        primary contact
                     </p>
                     <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                        <a
                           href="mailto:joelantony2107@gmail.com"
                           style={{ fontFamily: "var(--font-mono)", fontSize: "0.95rem", fontWeight: 600, color: "var(--accent-teal)", textDecoration: "none" }}
                        >
                           joelantony2107@gmail.com
                        </a>
                        <button
                           onClick={copyEmail}
                           className="panel-subtle mono-label"
                           style={{
                              borderRadius: 3,
                              padding: "0.25rem 0.6rem",
                              cursor: "pointer",
                              color: copied ? "var(--accent-teal)" : "var(--text-muted)",
                              border: copied ? "1px solid rgba(94,234,212,0.3)" : "1px solid var(--hairline)",
                              background: copied ? "rgba(94,234,212,0.1)" : undefined,
                           }}
                        >
                           {copied ? "✓ copied" : "copy"}
                        </button>
                     </div>
                  </div>

                  {!showForm ? (
                     <button
                        onClick={() => setShowForm(true)}
                        disabled={messagesSentToday >= 2}
                        className={messagesSentToday >= 2 ? "btn-ghost" : "btn-solid"}
                        style={{ marginBottom: "2rem", cursor: messagesSentToday >= 2 ? "not-allowed" : "pointer", opacity: messagesSentToday >= 2 ? 0.5 : 1 }}
                     >
                        {messagesSentToday >= 2 ? "Daily limit reached" : "Send me a message"} <Send size={15} />
                     </button>
                  ) : (
                     <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.1rem", marginBottom: "2rem", textAlign: "left" }}>
                        <div style={{ display: "flex", gap: "1rem" }}>
                           <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                              <label htmlFor="name" className="mono-label">name</label>
                              <input type="text" id="name" name="name" required style={inputStyles} onFocus={onFocus} onBlur={onBlur} />
                           </div>
                           <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                              <label htmlFor="email" className="mono-label">email</label>
                              <input type="email" id="email" name="email" required style={inputStyles} onFocus={onFocus} onBlur={onBlur} />
                           </div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                           <label htmlFor="message" className="mono-label">message</label>
                           <textarea id="message" name="message" rows={4} required style={{ ...inputStyles, resize: "none" }} onFocus={onFocus} onBlur={onBlur} />
                        </div>
                        <div style={{ display: "flex", gap: "1rem" }}>
                           <button type="button" onClick={() => setShowForm(false)} className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>
                              <X size={15} /> Cancel
                           </button>
                           <button
                              type="submit"
                              disabled={formStatus === "submitting"}
                              className="btn-solid"
                              style={{
                                 flex: 2,
                                 justifyContent: "center",
                                 opacity: formStatus === "submitting" ? 0.7 : 1,
                                 cursor: formStatus === "submitting" ? "not-allowed" : "pointer",
                                 background: formStatus === "success" ? "var(--accent-teal)" : formStatus === "error" ? "var(--accent-red)" : undefined,
                                 borderColor: formStatus === "success" ? "var(--accent-teal)" : formStatus === "error" ? "var(--accent-red)" : undefined,
                              }}
                           >
                              {formStatus === "idle" && (<><Send size={15} /> Send message</>)}
                              {formStatus === "submitting" && "Sending..."}
                              {formStatus === "success" && "✓ Message sent"}
                              {formStatus === "error" && "Failed to send"}
                           </button>
                        </div>
                     </form>
                  )}

                  <div style={{ height: 1, background: "var(--hairline)", margin: "0 auto 1.5rem", maxWidth: 200 }} />

                  <div style={{ display: "flex", gap: "0.6rem", justifyContent: "center", flexWrap: "wrap" }}>
                     {SOCIAL_LINKS.map((link) => (
                        <a
                           key={link.label}
                           href={link.href}
                           target={link.href.startsWith("mailto") ? "_self" : "_blank"}
                           rel="noopener noreferrer"
                           className="panel-subtle panel-hover"
                           style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                              padding: "0.5rem 1rem",
                              borderRadius: "var(--radius-sm)",
                              color: link.color,
                              textDecoration: "none",
                              fontFamily: "var(--font-mono)",
                              fontSize: "0.78rem",
                           }}
                        >
                           {link.icon}
                           {link.label}
                        </a>
                     ))}
                  </div>
               </div>
            </motion.div>

            <motion.footer
               initial={{ opacity: 0 }}
               animate={inView ? { opacity: 1 } : {}}
               transition={{ delay: 0.6 }}
               style={{ textAlign: "center", padding: "3rem 2rem 1rem", marginTop: "3rem" }}
            >
               <div style={{ height: 1, background: "var(--hairline)", marginBottom: "2rem" }} />
               <p className="mono-label">
                  designed &amp; built by <span className="accent-text" style={{ fontWeight: 600 }}>joel antony</span> · {new Date().getFullYear()} · next.js + framer motion
               </p>
            </motion.footer>
         </div>
      </section>
   );
}