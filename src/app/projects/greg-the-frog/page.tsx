import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/sections/ProjectDetail";
import { projects } from "@/data/resume";

const project = projects.find((item) => item.slug === "greg-the-frog");

export const metadata: Metadata = {
  title: `Greg the Frog Project`,
  description:
    "Project detail page for Greg the Frog, a Unity gameplay systems project by Guna Sekhar Reddy Bakka."
};

export default function GregTheFrogPage() {
  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}
