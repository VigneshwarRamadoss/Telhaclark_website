"use client";

import Image from "next/image";
import { Project } from "@/types";
import { motion, useReducedMotion, MotionValue, useTransform, useMotionValue } from "framer-motion";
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
    priority = false,
}: ProjectCardProps) {
    const shouldReduceMotion = useReducedMotion();
    const displayIndex = String(index + 1).padStart(2, "0");

    // Parallax Logic
    const isRight = index % 3 === 2;
    const parallaxRange = isRight
        ? [MotionTokens.distance.md, -MotionTokens.distance.md]
        : [-MotionTokens.distance.md, MotionTokens.distance.md];
    const parallaxY = useTransform(
        scrollYProgress,
        [0, 1],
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

    // 3D Tilt Logic
    const tiltX = useMotionValue(0);
    const tiltY = useMotionValue(0);
    const rotateX = useTransform(tiltY, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(tiltX, [-0.5, 0.5], ["-5deg", "5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        tiltX.set(xPct);
        tiltY.set(yPct);
    };

    const handleMouseLeave = () => {
        tiltX.set(0);
        tiltY.set(0);
    };

    return (
        <motion.div
            className="group relative w-full h-full"
            style={{ y: parallaxY, perspective: 1000 }} // Use parallaxY for vertical movement
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <a
                href={`/work/${project.slug}`}
                className="block w-full h-full"
                data-cursor="VIEW"
                onClick={(e) => onClick(e, project)}
            >
                {/* Image Container with Blueprint -> Render transition */}
                <motion.div
                    className="relative overflow-hidden mb-6"
                    style={{
                        aspectRatio: isWide ? "16/10" : "3/4",
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                        background: "var(--soft)",
                    }}
                    data-project-image
                    initial={{
                        clipPath: getClipPath(true),
                        opacity: shouldReduceMotion ? 0 : 1,
                    }}
                    whileInView={{ clipPath: getClipPath(false), opacity: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{
                        duration: shouldReduceMotion
                            ? MotionTokens.timing.medium
                            : MotionTokens.timing.long,
                        ease: shouldReduceMotion
                            ? MotionTokens.ease.linear
                            : MotionTokens.ease.architectural,
                        delay: MotionTokens.delay.stagger * index,
                    }}
                >
                    {/* The Blueprint State */}
                    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
                        <motion.div
                            className="absolute inset-0 mix-blend-screen"
                            style={{ background: "var(--blueprint-blue)" }}
                            initial={{ opacity: 0.8 }}
                            whileInView={{ opacity: 0 }}
                            viewport={{ once: true, margin: "-20%" }}
                            transition={{
                                duration: MotionTokens.timing.medium,
                                delay:
                                    MotionTokens.delay.ui + MotionTokens.delay.stagger * index,
                                ease: MotionTokens.ease.architectural,
                            }}
                        />
                        {/* Grid/Technical Lines Overlay for blueprint feel */}
                        <motion.div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                backgroundImage: `linear-gradient(var(--blueprint-grid) 1px, transparent 1px), linear-gradient(90deg, var(--blueprint-grid) 1px, transparent 1px)`,
                                backgroundSize: "20px 20px",
                            }}
                            initial={{ opacity: 0.2 }}
                            whileInView={{ opacity: 0 }}
                            viewport={{ once: true, margin: "-20%" }}
                            transition={{
                                duration: MotionTokens.timing.slow,
                                delay:
                                    MotionTokens.delay.ui * 2 + MotionTokens.delay.stagger * index,
                                ease: MotionTokens.ease.architectural,
                            }}
                        />
                    </div>

                    {/* Parallax Image Inner — grayscale → color on hover */}
                    <div className="relative w-full h-[120%] -top-[10%]">
                        <Image
                            src={project.coverPath}
                            alt={project.title}
                            fill
                            priority={priority}
                            unoptimized={true}
                            className="object-cover transition-all group-hover:scale-105 will-change-transform will-change-filter"
                            style={{
                                transitionDuration: `${MotionTokens.timing.long}s`,
                                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                                filter: 'grayscale(0.6)',
                            }}
                            sizes={
                                isWide
                                    ? "(max-width: 768px) 100vw, 66vw"
                                    : "(max-width: 768px) 100vw, 33vw"
                            }
                        />

                        {/* Localized Spotlight Reveal */}
                        <motion.div
                            className="absolute inset-0 z-10 pointer-events-none mix-blend-normal opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                            style={{
                                background: useTransform(
                                    [tiltX, tiltY],
                                    ([x, y]: any) => `radial-gradient(600px circle at ${50 + x * 100}% ${50 + y * 100}%, transparent 0%, rgba(0,0,0,0.4) 100%)`
                                )
                            }}
                        />

                        {/* Color Reveal Mask */}
                        <motion.div
                            className="absolute inset-0 z-[5] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
                            style={{
                                clipPath: useTransform(
                                    [tiltX, tiltY],
                                    ([x, y]: any) => `circle(150px at ${50 + x * 100}% ${50 + y * 100}%)`
                                )
                            }}
                        >
                            <Image
                                src={project.coverPath}
                                alt={project.title}
                                fill
                                unoptimized={true}
                                className="object-cover scale-105"
                                style={{
                                    filter: 'grayscale(0) brightness(1.1)',
                                }}
                                sizes={
                                    isWide
                                        ? "(max-width: 768px) 100vw, 66vw"
                                        : "(max-width: 768px) 100vw, 33vw"
                                }
                            />
                        </motion.div>
                    </div>

                    {/* Blueprint Text Label */}
                    <motion.div
                        className="absolute top-4 left-4 z-20"
                        initial={{ opacity: 0.6, y: MotionTokens.distance.sm }}
                        whileInView={{ opacity: 0, y: 0 }} // @guardrail-exception: Zero state is standard
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{
                            duration: MotionTokens.timing.medium,
                            delay: MotionTokens.delay.ui + MotionTokens.delay.stagger * index,
                            ease: MotionTokens.ease.architectural,
                        }}
                    >
                        <span
                            className="text-[10px] font-mono uppercase"
                            style={{ color: "var(--blueprint-label)", letterSpacing: "0.2em" }}
                        >
                            Technical Preview // Draft
                        </span>
                    </motion.div>

                    {/* Editorial Index Number Overlay */}
                    <span
                        className="absolute bottom-4 left-5 text-[clamp(4rem,8vw,6rem)] font-serif italic font-light leading-none select-none pointer-events-none z-20 mix-blend-difference"
                        style={{ color: "var(--background)", opacity: 0.15 }}
                    >
                        {displayIndex}
                    </span>
                </motion.div>

                {/* Metadata — refined layout */}
                <div className="flex flex-col gap-2 pt-1">
                    <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-lg md:text-xl font-serif italic lowercase tracking-tight overflow-hidden flex">
                            <FluidType>{project.title}</FluidType>
                        </h3>
                        <span
                            className="shrink-0 text-[11px] uppercase text-muted font-mono tabular-nums"
                            style={{ letterSpacing: "0.25em" }}
                        >
                            {project.year}
                        </span>
                    </div>
                    <Reveal delay={MotionTokens.delay.stagger}>
                        <div className="flex items-center gap-3">
                            <span
                                className="inline-block px-2 py-0.5 text-[8px] uppercase font-mono border rounded-full text-muted"
                                style={{
                                    borderColor: "var(--border)",
                                    letterSpacing: "0.2em",
                                }}
                            >
                                {project.typology}
                            </span>
                            {project.location && (
                                <span
                                    className="text-[9px] uppercase font-mono"
                                    style={{
                                        color: "var(--muted)",
                                        opacity: 0.6,
                                        letterSpacing: "0.15em",
                                    }}
                                >
                                    {project.location}
                                </span>
                            )}
                        </div>
                    </Reveal>
                </div>

                {/* Hover lift line — subtle bottom accent */}
                <div
                    className="mt-4 h-[1px] overflow-hidden"
                    style={{ background: "var(--border)" }}
                >
                    <motion.div
                        className="h-full origin-left"
                        style={{ background: "var(--foreground)" }}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{
                            duration: MotionTokens.timing.long,
                            ease: MotionTokens.ease.architectural,
                            delay: MotionTokens.delay.ui + MotionTokens.delay.stagger * index,
                        }}
                    />
                </div>
            </a>
        </motion.div>
    );
}
