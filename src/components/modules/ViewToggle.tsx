"use client";

import { cn } from "@/lib/utils";

interface ViewToggleProps {
    view: "grid" | "list";
    onChange: (view: "grid" | "list") => void;
}

export default function ViewToggle({ view, onChange }: ViewToggleProps) {
    return (
        <div className="flex items-center space-x-2 border border-border rounded-full p-1 bg-white">
            <button
                onClick={() => onChange("grid")}
                className={cn(
                    "p-2 rounded-full transition-colors",
                    view === "grid" ? "bg-black text-white" : "text-muted hover:text-black"
                )}
                aria-label="Grid View"
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                </svg>
            </button>
            <button
                onClick={() => onChange("list")}
                className={cn(
                    "p-2 rounded-full transition-colors",
                    view === "list" ? "bg-black text-white" : "text-muted hover:text-black"
                )}
                aria-label="List View"
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
            </button>
        </div>
    );
}
