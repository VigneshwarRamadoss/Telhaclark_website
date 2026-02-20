"use client";

import { useState, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { MotionTokens } from "../motion/system/MotionTokens";

interface ProjectLinkProps {
    project: Project;
    index: number;
    onHover: (slug: string | null) => void;
}

function ProjectLink({ project, index, onHover }: ProjectLinkProps) {
    const displayIndex = String(index + 1).padStart(2, "0");

    return (
        <Link
            href={`/work/${project.slug}`}
            className="group block w-full border-b border-[var(--border)] py-10 md:py-14 relative z-10"
            onMouseEnter={() => onHover(project.slug)}
            onMouseLeave={() => onHover(null)}
            data-cursor="VIEW"
        >
            {/* Animated hover line */}
            <motion.div
                className="absolute bottom-0 left-0 h-[1px] bg-[var(--foreground)] origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: MotionTokens.timing.long, ease: MotionTokens.ease.architectural }}
            />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div className="flex items-start md:items-end gap-6">
                    {/* Index Number */}
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted/40 font-mono tabular-nums pt-2 md:pt-0 shrink-0">
                        {displayIndex}
                    </span>

                    <div className="space-y-3">
                        <span className="text-[9px] uppercase tracking-[0.25em] text-muted/50 font-mono block">
                            {project.typology}
                            {project.location && <> — {project.location}</>}
                        </span>
                        <h2 className="text-[8vw] md:text-[5vw] leading-[0.9] font-serif font-light tracking-tighter lowercase group-hover:italic group-hover:translate-x-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]">
                            {project.title}
                        </h2>
                    </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                    <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-muted/40 tabular-nums">
                        {project.year}
                    </span>
                    {/* Arrow indicator */}
                    <svg
                        className="w-4 h-4 text-muted/30 group-hover:text-[var(--foreground)] group-hover:translate-x-1 transition-all duration-500"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </div>
            </div>
        </Link>
    );
}

export default function WorksListHover({ projects }: { projects: Project[] }) {
    const [activeSlug, setActiveSlug] = useState<string | null>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springX = useSpring(mouseX, { stiffness: 80, damping: 20, mass: 0.5 });
    const springY = useSpring(mouseY, { stiffness: 80, damping: 20, mass: 0.5 });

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
                {projects.map((project, index) => (
                    <ProjectLink
                        key={project.slug}
                        project={project}
                        index={index}
                        onHover={setActiveSlug}
                    />
                ))}
            </div>

            {/* Floating Image reveal */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-50 w-[28vmax] aspect-[3/4] overflow-hidden rounded-sm border hidden md:block"
                style={{
                    borderColor: "var(--border)",
                    x: springX,
                    y: springY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: activeSlug ? 1 : 0,
                    scale: activeSlug ? 1 : 0.85,
                }}
                transition={{
                    opacity: { duration: MotionTokens.timing.medium },
                    scale: { duration: MotionTokens.timing.medium }
                }}
            >
                {projects.map((project) => (
                    <motion.div
                        key={project.slug}
                        className="absolute inset-0"
                        animate={{
                            opacity: activeSlug === project.slug ? 1 : 0,
                            scale: activeSlug === project.slug ? 1.05 : 1
                        }}
                        transition={{ duration: MotionTokens.timing.long, ease: MotionTokens.ease.architectural }}
                    >
                        <Image
                            src={project.coverPath}
                            alt={project.title}
                            fill
                            className="object-cover"
                            sizes="28vw"
                        />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
