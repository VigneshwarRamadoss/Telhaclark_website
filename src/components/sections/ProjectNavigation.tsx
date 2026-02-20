"use client";

import Link from "next/link";
import { Project } from "@/types";
import { Reveal } from "../motion/primitives/Reveal";

export default function ProjectNavigation({ nextProject }: { nextProject: Project }) {
    if (!nextProject) return null;

    return (
        <div className="container mx-auto px-6 py-32 border-t border-border mt-32">
            <Reveal width="100%">
                <Link href={`/work/${nextProject.slug}`} className="group block text-center">
                    <span className="text-xs uppercase tracking-[0.2em] text-muted mb-4 block transition-colors" style={{ color: "var(--muted)" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--foreground)"} onMouseLeave={(e) => e.currentTarget.style.color = "var(--muted)"}>
                        Next Project
                    </span>
                    <h2 className="text-[8vw] md:text-[6vw] font-light leading-none tracking-tighter uppercase transition-opacity duration-500 ease-architectural group-hover:opacity-50">
                        {nextProject.title}
                    </h2>
                    <div className="mt-8">
                        <span className="inline-block border-b pb-1 text-sm uppercase tracking-[0.1em]" style={{ borderColor: "var(--foreground)" }}>View Project</span>
                    </div>
                </Link>
            </Reveal>
        </div>
    );
}
