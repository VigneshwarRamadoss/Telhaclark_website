"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

import { MotionTokens } from "../motion/system/MotionTokens";

import Magnetic from "../motion/primitives/Magnetic";

interface ViewToggleProps {
    view: "grid" | "list";
    onChange: (view: "grid" | "list") => void;
}

export default function ViewToggle({ view, onChange }: ViewToggleProps) {
    return (
        <div className="flex items-center border border-[var(--border)] rounded-full p-0.5 bg-[var(--background)]">
            <Magnetic scale={1.2}>
                <button
                    onClick={() => onChange("grid")}
                    className={cn(
                        "relative p-2.5 rounded-full transition-colors duration-300",
                        view === "grid" ? "text-[var(--background)]" : "text-muted hover:text-[var(--foreground)]"
                    )}
                    aria-label="Grid View"
                >
                    {view === "grid" && (
                        <motion.span
                            layoutId="view-indicator"
                            className="absolute inset-0 rounded-full bg-[var(--foreground)]"
                            transition={{ type: "spring", bounce: 0.15, duration: MotionTokens.timing.fast }}
                        />
                    )}
                    <svg className="relative z-10" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                    </svg>
                </button>
            </Magnetic>

            <Magnetic scale={1.2}>
                <button
                    onClick={() => onChange("list")}
                    className={cn(
                        "relative p-2.5 rounded-full transition-colors duration-300",
                        view === "list" ? "text-[var(--background)]" : "text-muted hover:text-[var(--foreground)]"
                    )}
                    aria-label="List View"
                >
                    {view === "list" && (
                        <motion.span
                            layoutId="view-indicator"
                            className="absolute inset-0 rounded-full bg-[var(--foreground)]"
                            transition={{ type: "spring", bounce: 0.15, duration: MotionTokens.timing.fast }}
                        />
                    )}
                    <svg className="relative z-10" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" />
                    </svg>
                </button>
            </Magnetic>
        </div>
    );
}
