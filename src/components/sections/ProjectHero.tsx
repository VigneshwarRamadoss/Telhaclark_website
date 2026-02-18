"use client";

import Image from "next/image";
import { Project } from "@/types";
import { Reveal } from "../motion/primitives/Reveal";

export default function ProjectHero({ project }: { project: Project }) {
    return (
        <section className="relative w-full h-[80vh] md:h-screen flex items-end pb-12 md:pb-20 px-6">
            <div className="absolute inset-0 z-0 select-none">
                <Image
                    src={project.heroPath}
                    alt={project.title}
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/10" />
            </div>

            <div className="relative z-10 w-full container mx-auto text-white">
                <Reveal width="100%">
                    <h1 className="text-[10vw] md:text-[8vw] leading-[0.85] font-light tracking-tighter uppercase mb-8">
                        {project.title}
                    </h1>
                </Reveal>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 border-t border-white/30 pt-6">
                    <Reveal delay={0.2}>
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-[0.2em] opacity-70 mb-2">Location</span>
                            <span className="text-sm font-light">{project.location}</span>
                        </div>
                    </Reveal>

                    <Reveal delay={0.3}>
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-[0.2em] opacity-70 mb-2">Typology</span>
                            <span className="text-sm font-light">{project.typology}</span>
                        </div>
                    </Reveal>

                    <Reveal delay={0.4}>
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-[0.2em] opacity-70 mb-2">Year</span>
                            <span className="text-sm font-light">{project.year}</span>
                        </div>
                    </Reveal>

                    <Reveal delay={0.5}>
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-[0.2em] opacity-70 mb-2">Status</span>
                            <span className="text-sm font-light">{project.status}</span>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
