"use client";

import { useState, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";

interface ProjectLinkProps {
    project: Project;
    onHover: (slug: string | null) => void;
}

function ProjectLink({ project, onHover }: ProjectLinkProps) {
    return (
        <Link
            href={`/work/${project.slug}`}
            className="group block w-full border-b border-border py-12 md:py-16 relative z-10"
            onMouseEnter={() => onHover(project.slug)}
            onMouseLeave={() => onHover(null)}
            data-cursor="VIEW"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
                <div className="space-y-4">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-muted opacity-60 font-mono">
                        {project.typology} {project.location && `— ${project.location}`}
                    </span>
                    <h2 className="text-[6vw] md:text-[4vw] leading-[0.9] font-serif font-light tracking-tighter uppercase group-hover:italic group-hover:translate-x-4 transition-all duration-500">
                        {project.title}
                    </h2>
                </div>
                <div className="mt-6 md:mt-0 text-[10px] uppercase tracking-[0.25em] font-mono opacity-40">
                    {project.year}
                </div>
            </div>
        </Link>
    );
}

export default function WorksListHover({ projects }: { projects: Project[] }) {
    const [activeSlug, setActiveSlug] = useState<string | null>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth movement for the floating image
    const springX = useSpring(mouseX, { stiffness: 100, damping: 20, mass: 0.5 });
    const springY = useSpring(mouseY, { stiffness: 100, damping: 20, mass: 0.5 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <div className="relative w-full">
            <div className="flex flex-col">
                {projects.map((project) => (
                    <ProjectLink
                        key={project.slug}
                        project={project}
                        onHover={setActiveSlug}
                    />
                ))}
            </div>

            {/* Floating Image reveal */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-50 w-[30vmax] aspect-[3/4] overflow-hidden bg-soft pointer-events-none hidden md:block"
                style={{
                    x: springX,
                    y: springY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: activeSlug ? 1 : 0,
                    scale: activeSlug ? 1 : 0.8,
                }}
                transition={{ opacity: { duration: 0.4 }, scale: { duration: 0.4 } }}
            >
                {projects.map((project) => (
                    <motion.div
                        key={project.slug}
                        className="absolute inset-0"
                        animate={{
                            opacity: activeSlug === project.slug ? 1 : 0,
                            scale: activeSlug === project.slug ? 1.1 : 1
                        }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <Image
                            src={project.coverPath}
                            alt={project.title}
                            fill
                            className="object-cover"
                            sizes="30vw"
                        />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
