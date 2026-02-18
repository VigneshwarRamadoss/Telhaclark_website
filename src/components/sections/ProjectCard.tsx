"use client";

import Image from "next/image";
import { Project } from "@/types";
import { motion, useReducedMotion, MotionValue, useTransform } from "framer-motion";
import { MotionTokens } from "../motion/system/MotionTokens";
import FluidType from "../motion/primitives/FluidType";
import { Reveal } from "../motion/primitives/Reveal";

interface ProjectCardProps {
    project: Project;
    index: number;
    scrollYProgress: MotionValue<number>;
    onClick: (e: React.MouseEvent<HTMLAnchorElement>, project: Project) => void;
    isWide?: boolean;
    priority?: boolean;
}

export default function ProjectCard({
    project,
    index,
    scrollYProgress,
    onClick,
    isWide = false,
    priority = false
}: ProjectCardProps) {
    const shouldReduceMotion = useReducedMotion();
    const displayIndex = String(index + 1).padStart(2, "0");

    // Parallax Logic
    const isRight = (index % 3) === 2;
    const parallaxRange = isRight
        ? [MotionTokens.distance.md, -MotionTokens.distance.md]
        : [-MotionTokens.distance.md, MotionTokens.distance.md];
    const y = useTransform(
        scrollYProgress, [0, 1],
        shouldReduceMotion ? [0, 0] : parallaxRange
    );

    // Shutter Reveal Logic
    const direction = index % 2 === 0 ? "horizontal" : "vertical";

    const getClipPath = (isInitial: boolean) => {
        if (shouldReduceMotion) return "inset(0% 0% 0% 0%)";
        switch (direction) {
            case "vertical":
                return isInitial ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 0% 0%)";
            case "horizontal":
                return isInitial ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 0%)";
            default:
                return "inset(0% 0% 0% 0%)";
        }
    };

    return (
        <motion.div
            className="group relative w-full h-full"
            style={{ y }}
        >
            <a
                href={`/work/${project.slug}`}
                className="block w-full h-full"
                data-cursor="VIEW"
                onClick={(e) => onClick(e, project)}
            >
                {/* Image Container with Shutter Reveal */}
                <motion.div
                    className="relative overflow-hidden bg-soft mb-6"
                    style={{ aspectRatio: isWide ? "16/10" : "3/4" }}
                    data-project-image
                    initial={{ clipPath: getClipPath(true), opacity: shouldReduceMotion ? 0 : 1 }}
                    whileInView={{ clipPath: getClipPath(false), opacity: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{
                        duration: shouldReduceMotion ? MotionTokens.timing.medium : MotionTokens.timing.long,
                        ease: shouldReduceMotion ? MotionTokens.ease.linear : MotionTokens.ease.architectural,
                        delay: MotionTokens.delay.stagger * index,
                    }}
                >
                    {/* Parallax Image Inner — grayscale → color on hover */}
                    <div className="relative w-full h-[120%] -top-[10%]">
                        <Image
                            src={project.coverPath}
                            alt={project.title}
                            fill
                            priority={priority}
                            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.5s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                            sizes={isWide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                        />
                    </div>

                    {/* Editorial Index Number Overlay */}
                    <span className="absolute bottom-4 left-5 text-[clamp(3rem,6vw,5rem)] font-serif italic font-light leading-none text-white/[0.08] select-none pointer-events-none z-10">
                        {displayIndex}
                    </span>
                </motion.div>

                {/* Metadata — refined layout */}
                <div className="flex flex-col gap-2 pt-1">
                    <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-lg md:text-xl font-serif italic lowercase tracking-tight overflow-hidden flex">
                            <FluidType>{project.title}</FluidType>
                        </h3>
                        <span className="shrink-0 text-[9px] uppercase tracking-[0.25em] text-muted font-mono tabular-nums">
                            {project.year}
                        </span>
                    </div>
                    <Reveal delay={0.1}>
                        <div className="flex items-center gap-3">
                            <span className="inline-block px-2 py-0.5 text-[8px] uppercase tracking-[0.2em] font-mono border border-[var(--border)] rounded-full text-muted">
                                {project.typology}
                            </span>
                            {project.location && (
                                <span className="text-[9px] uppercase tracking-[0.15em] text-muted/60 font-mono">
                                    {project.location}
                                </span>
                            )}
                        </div>
                    </Reveal>
                </div>

                {/* Hover lift line — subtle bottom accent */}
                <div className="mt-4 h-[1px] bg-[var(--border)] overflow-hidden">
                    <motion.div
                        className="h-full bg-[var(--foreground)] origin-left"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: MotionTokens.timing.long, ease: MotionTokens.ease.architectural, delay: 0.3 + MotionTokens.delay.stagger * index }}
                    />
                </div>
            </a>
        </motion.div>
    );
}
