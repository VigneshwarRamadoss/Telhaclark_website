"use client";

import Image from "next/image";
import { Project } from "@/types";
import ShutterReveal from "../motion/ShutterReveal";
import ImageParallax from "../motion/ImageParallax";
import { Reveal } from "../motion/Reveal";
import FluidType from "../motion/FluidType";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import BlueprintReveal from "../motion/BlueprintReveal";
import { useTransitionContext } from "../motion/TransitionContext";

interface WorksGridItemProps {
    project: Project;
    index: number;
    scrollYProgress: MotionValue<number>;
    onProjectClick: (e: React.MouseEvent<HTMLAnchorElement>, project: Project) => void;
}

function WorksGridItem({ project, index, scrollYProgress, onProjectClick }: WorksGridItemProps) {
    const isWide = index % 3 === 0;
    const colSpan = isWide ? "md:col-span-8" : "md:col-span-4";
    const evenRow = Math.floor(index / 3) % 2 === 0;

    const isRight = (index % 3) === 2;
    const parallaxRange = isRight ? [50, -50] : [-50, 50];
    const y = useTransform(scrollYProgress, [0, 1], parallaxRange);

    const offsetClass = isWide ? (index % 6 === 0 ? "md:-mt-12" : "md:mt-12") : (evenRow ? "md:mt-32" : "md:-mt-12");

    return (
        <motion.div
            className={`${colSpan} ${offsetClass} group`}
            style={{ y }}
        >
            <a
                href={`/work/${project.slug}`}
                className="block"
                data-cursor="VIEW"
                onClick={(e) => onProjectClick(e, project)}
            >
                {index === 0 ? (
                    <BlueprintReveal>
                        <div
                            className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-soft"
                            data-project-image
                        >
                            <ShutterReveal
                                direction={index % 2 === 0 ? "horizontal" : "vertical"}
                                delay={0.1}
                            >
                                <ImageParallax speed={0.1}>
                                    <Image
                                        src={project.coverPath}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale"
                                        sizes={isWide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                                    />
                                </ImageParallax>
                            </ShutterReveal>
                        </div>
                    </BlueprintReveal>
                ) : (
                    <div
                        className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-soft"
                        data-project-image
                    >
                        <ShutterReveal
                            direction={index % 2 === 0 ? "horizontal" : "vertical"}
                            delay={0.1}
                        >
                            <ImageParallax speed={0.1}>
                                <Image
                                    src={project.coverPath}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale"
                                    sizes={isWide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                                />
                            </ImageParallax>
                        </ShutterReveal>
                    </div>
                )}

                <div className="space-y-2">
                    <h3 className="text-xl font-serif italic lowercase tracking-tight overflow-hidden flex">
                        <FluidType>{project.title}</FluidType>
                    </h3>
                    <Reveal delay={0.1}>
                        <div className="flex justify-between items-center text-[9px] uppercase tracking-[0.25em] text-muted font-mono">
                            <span>{project.typology} {project.location && `— ${project.location}`}</span>
                            <span>{project.year}</span>
                        </div>
                    </Reveal>
                </div>
            </a>
        </motion.div>
    );
}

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
        return <div className="text-center py-20 text-muted">No works found.</div>;
    }

    return (
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-32">
            {projects.map((project, index) => (
                <WorksGridItem
                    key={project.slug}
                    project={project}
                    index={index}
                    scrollYProgress={scrollYProgress}
                    onProjectClick={handleProjectClick}
                />
            ))}
        </div>
    );
}
