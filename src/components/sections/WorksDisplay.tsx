"use client";

import { Suspense, useState } from "react";
import { Project } from "@/types";
import WorksGrid from "./WorksGrid";
import WorksListHover from "./WorksListHover";
import ViewToggle from "./ViewToggle";
import FilterBar from "./FilterBar";

export default function WorksDisplay({ projects }: { projects: Project[] }) {
    const [view, setView] = useState<"grid" | "list">("grid");

    return (
        <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center sticky top-[88px] bg-[var(--background)]/90 backdrop-blur-md z-40 mb-12 border-b border-[var(--border)] py-6 gap-4">
                <Suspense fallback={<div>Loading...</div>}>
                    <FilterBar />
                </Suspense>
                <ViewToggle view={view} onChange={setView} />
            </div>

            <div className="min-h-[50vh]">
                {view === "grid" ? (
                    <WorksGrid projects={projects} />
                ) : (
                    <WorksListHover projects={projects} />
                )}
            </div>
        </>
    );
}
