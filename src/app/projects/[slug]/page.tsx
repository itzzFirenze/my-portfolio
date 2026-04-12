import { PROJECTS } from "@/data/projects";
import type { Metadata } from "next";
import ProjectDetailClient from "./ProjectDetailClient";
import { notFound } from "next/navigation";

// Generate static params for all projects at build time
export async function generateStaticParams() {
   return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
   params,
}: {
   params: Promise<{ slug: string }>;
}): Promise<Metadata> {
   const { slug } = await params;
   const project = PROJECTS.find((p) => p.slug === slug);
   if (!project) return { title: "Project | Joel Antony" };
   return {
      title: `${project.title} | Joel Antony`,
      description: project.description,
   };
}

export default async function ProjectPage({
   params,
}: {
   params: Promise<{ slug: string }>;
}) {
   const { slug } = await params;
   const project = PROJECTS.find((p) => p.slug === slug);
   if (!project) notFound();

   const { icon: _icon, ...clientSafeProject } = project!;
   return <ProjectDetailClient project={clientSafeProject} />;
}
