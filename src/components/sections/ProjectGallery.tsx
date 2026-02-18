"use client";

import Image from "next/image";
import { Project } from "@/types";
import { Reveal } from "../motion/primitives/Reveal";

export default function ProjectGallery({ project }: { project: Project }) {
    if (!project.gallery || project.gallery.length === 0) return null;

    return (
        <section className="container mx-auto px-6 py-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                <div className="md:col-span-2 mb-16 md:mb-32 max-w-2xl">
                    <Reveal>
                        <h2 className="text-sm uppercase tracking-[0.2em] font-medium text-muted mb-8">The Vision</h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="text-xl md:text-3xl font-light leading-relaxed">
                            {project.description}
                        </p>
                    </Reveal>
                </div>

                {project.gallery.map((imagePath, index) => (
                    <div
                        key={index}
                        className={`relative w-full overflow-hidden bg-soft ${index % 3 === 0 ? "md:col-span-2 aspect-[16/9]" : "aspect-[4/5]"
                            }`}
                    >
                        <Reveal delay={index * 0.1} width="100%">
                            <Image
                                src={imagePath}
                                alt={`${project.title} Gallery ${index + 1}`}
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-1000 ease-architectural"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </Reveal>
                    </div>
                ))}
            </div>
        </section>
    );
}
