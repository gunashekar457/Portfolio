import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/sections/ProjectDetail";
import { projects } from "@/data/resume";

const project = projects.find((item) => item.slug === "shaperfolk");

export const metadata: Metadata = {
  title: "Shaperfolk Project",
  description:
    "Project detail page for Shaperfolk, a modular data-driven Unity tower defense framework."
};

export default function ShaperfolkPage() {
  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}
