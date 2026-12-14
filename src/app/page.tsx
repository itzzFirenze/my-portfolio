"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";

// Dynamically imported to avoid SSR issues with canvas/DOM APIs
const ParticleCanvas = dynamic(() => import("@/components/ParticleCanvas"), { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/ScrollProgress"), { ssr: false });

import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => setLoaded(true), []);

  return (
    <>
      {/* Utilities */}
      <LoadingScreen onComplete={handleLoadComplete} />
      <ScrollProgress />
      <ParticleCanvas />

      {/* App */}
      <div style={{ visibility: loaded ? "visible" : "hidden" }}>
        <Navbar />
        <main style={{ position: "relative", zIndex: 2 }}>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <ContactSection />
        </main>
      </div>
    </>
  );
}
