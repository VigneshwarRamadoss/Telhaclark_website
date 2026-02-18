"use client";

import { Project } from "@/types";
import { useScroll } from "framer-motion";
import { useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useTransitionContext } from "@/components/motion/transitions/TransitionContext";
import ProjectCard from "./ProjectCard";

export default function WorksGrid({ projects }: { projects: Project[] }) {
    const containerRef = useRef(null);
    const router = useRouter();
    const { startTransition } = useTransitionContext();

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const handleProjectClick = useCallback(
        (e: React.MouseEvent<HTMLAnchorElement>, project: Project) => {
            e.preventDefault();

            const imageContainer = e.currentTarget.querySelector("[data-project-image]");
            const rect = imageContainer?.getBoundingClientRect();

            if (rect) {
                startTransition(project.slug, project.coverPath, rect);
            }

            setTimeout(() => {
                router.push(`/work/${project.slug}`);
            }, 400);
        },
        [startTransition, router]
    );

    if (projects.length === 0) {
        return (
            <div className="text-center py-32 text-muted">
                <p className="text-sm uppercase tracking-[0.2em] font-mono">No works found</p>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-20 md:gap-y-40">
            {projects.map((project, index) => {
                const isWide = index % 3 === 0;
                const colSpan = isWide ? "md:col-span-8" : "md:col-span-4";
                const evenRow = Math.floor(index / 3) % 2 === 0;
                const offsetClass = isWide
                    ? (index % 6 === 0 ? "" : "md:mt-16")
                    : (evenRow ? "md:mt-32" : "md:-mt-16");

                return (
                    <div className={`${colSpan} ${offsetClass}`} key={project.slug}>
                        <ProjectCard
                            project={project}
                            index={index}
                            scrollYProgress={scrollYProgress}
                            onClick={handleProjectClick}
                            isWide={isWide}
                            priority={index < 2}
                        />
                    </div>
                );
            })}
        </div>
    );
}
