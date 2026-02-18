import { getProjects } from "@/lib/projects";
import WorksDisplay from "@/components/sections/WorksDisplay";
import { TextReveal } from "@/components/motion/primitives/TextReveal";
import FloatingText from "@/components/motion/effects/FloatingText";

export default async function WorksPage({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined };
}) {
    const allProjects = await getProjects();

    const typology = searchParams.typology as string | undefined;
    const location = searchParams.location as string | undefined;

    let filteredProjects = allProjects;

    if (typology && typology !== "All") {
        filteredProjects = filteredProjects.filter((p) => p.typology === typology);
    }

    if (location && location !== "All") {
        filteredProjects = filteredProjects.filter((p) => p.location.includes(location));
    }

    return (
        <div className="pt-40 pb-24">
            <div className="container mx-auto px-6 mb-8">
                <TextReveal
                    className="text-[12vw] leading-[0.85] font-light tracking-tighter uppercase mb-4 font-serif"
                >
                    Works
                </TextReveal>
                <div className="flex items-center gap-3 mt-4">
                    <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-muted tabular-nums">
                        {filteredProjects.length} {filteredProjects.length === 1 ? "Project" : "Projects"}
                    </span>
                    <div className="flex-1 h-[1px] bg-[var(--border)]" />
                </div>
            </div>
            <FloatingText text="Architecture · Interior · Landscape" direction="right" speed={0.2} />
            <div className="container mx-auto px-6 mt-12">
                <WorksDisplay projects={filteredProjects} />
            </div>
        </div>
    );
}
