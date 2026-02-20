"use client";

import Image from "next/image";
import { Project } from "@/types";
import { Reveal } from "@/components/motion/primitives/Reveal";
import { MotionTokens } from "@/components/motion/system/MotionTokens";

export default function ProjectHero({ project }: { project: Project }) {
    return (
        <section
            className="relative w-full h-[80vh] md:h-screen flex items-end pb-12 md:pb-20 px-6"
            style={{
                background: "var(--background)",
                color: "var(--hero-fg)",
            }}
        >
            <div className="absolute inset-0 z-0 select-none">
                <Image
                    src={project.heroPath}
                    alt={project.title}
                    fill
                    className="object-cover"
                    style={{
                        filter: `brightness(var(--hero-image-brightness)) saturate(var(--hero-image-saturation))`,
                    }}
                    priority
                    sizes="100vw"
                />
                <div
                    className="absolute inset-0"
                    style={{ background: "var(--hero-overlay)" }}
                />
            </div>

            <div className="relative z-10 w-full container mx-auto">
                <Reveal width="100%">
                    <h1 className="text-[10vw] md:text-[8vw] leading-[0.85] font-light tracking-tighter uppercase mb-8">
                        {project.title}
                    </h1>
                </Reveal>

                <div
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-6"
                    style={{ borderTop: `1px solid var(--hero-border)` }}
                >
                    <Reveal delay={MotionTokens.delay.stagger * 1}>
                        <div className="flex flex-col">
                            <span
                                className="text-[10px] uppercase mb-2"
                                style={{ color: "var(--hero-muted)", letterSpacing: "0.2em" }}
                            >
                                Location
                            </span>
                            <span className="text-sm font-light">{project.location}</span>
                        </div>
                    </Reveal>

                    <Reveal delay={MotionTokens.delay.stagger * 2}>
                        <div className="flex flex-col">
                            <span
                                className="text-[10px] uppercase mb-2"
                                style={{ color: "var(--hero-muted)", letterSpacing: "0.2em" }}
                            >
                                Typology
                            </span>
                            <span className="text-sm font-light">{project.typology}</span>
                        </div>
                    </Reveal>

                    <Reveal delay={MotionTokens.delay.stagger * 3}>
                        <div className="flex flex-col">
                            <span
                                className="text-[10px] uppercase mb-2"
                                style={{ color: "var(--hero-muted)", letterSpacing: "0.2em" }}
                            >
                                Year
                            </span>
                            <span className="text-sm font-light">{project.year}</span>
                        </div>
                    </Reveal>

                    <Reveal delay={MotionTokens.delay.stagger * 4}>
                        <div className="flex flex-col">
                            <span
                                className="text-[10px] uppercase mb-2"
                                style={{ color: "var(--hero-muted)", letterSpacing: "0.2em" }}
                            >
                                Status
                            </span>
                            <span className="text-sm font-light">{project.status}</span>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
