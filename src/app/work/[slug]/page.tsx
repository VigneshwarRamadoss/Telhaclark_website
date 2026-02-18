import { getProjectBySlug, getProjects } from "@/lib/projects";
import ProjectHero from "@/components/sections/ProjectHero";
import ProjectGallery from "@/components/sections/ProjectGallery";
import ProjectNavigation from "@/components/sections/ProjectNavigation";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
    const projects = await getProjects();
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
    const project = await getProjectBySlug(params.slug);

    if (!project) {
        notFound();
    }

    const allProjects = await getProjects();
    const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
    const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

    return (
        <>
            <ProjectHero project={project} />
            <ProjectGallery project={project} />
            <ProjectNavigation nextProject={nextProject} />
        </>
    );
}
