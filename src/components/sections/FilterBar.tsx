"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const TYPOLOGIES = ["All", "Residential", "Commercial", "Public", "Interior"];
const LOCATIONS = ["All", "Melbourne", "Sydney", "Brisbane"];

import Magnetic from "../motion/primitives/Magnetic";
import { MotionTokens } from "../motion/system/MotionTokens";

export default function FilterBar() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const currentTypology = searchParams.get("typology") || "All";
    const currentLocation = searchParams.get("location") || "All";

    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString());
            if (value === "All") {
                params.delete(name);
            } else {
                params.set(name, value);
            }
            return params.toString();
        },
        [searchParams]
    );

    const handleFilterChange = (name: string, value: string) => {
        router.push(pathname + "?" + createQueryString(name, value), { scroll: false });
    };

    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 overflow-x-auto scrollbar-hide">
            {/* Typology Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
                {TYPOLOGIES.map((typology) => (
                    <Magnetic key={typology} scale={1.1}>
                        <button
                            onClick={() => handleFilterChange("typology", typology)}
                            className={cn(
                                "relative px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] font-mono rounded-full transition-colors duration-300",
                                currentTypology === typology
                                    ? "bg-[var(--foreground)] text-[var(--background)]"
                                    : "text-muted hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5"
                            )}
                        >
                            {currentTypology === typology && (
                                <motion.span
                                    layoutId="typology-pill"
                                    className="absolute inset-0 rounded-full bg-[var(--foreground)]"
                                    style={{ zIndex: -1 }}
                                    transition={{ type: "spring", bounce: 0.15, duration: MotionTokens.timing.medium }}
                                />
                            )}
                            <span className={cn("relative z-10", currentTypology === typology && "text-[var(--background)]")}>
                                {typology}
                            </span>
                        </button>
                    </Magnetic>
                ))}
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-[1px] h-4 bg-[var(--border)]" />

            {/* Location Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
                {LOCATIONS.map((loc) => (
                    <Magnetic key={loc} scale={1.1}>
                        <button
                            key={loc}
                            onClick={() => handleFilterChange("location", loc)}
                            className={cn(
                                "relative px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] font-mono rounded-full transition-colors duration-300",
                                currentLocation === loc
                                    ? "bg-[var(--foreground)] text-[var(--background)]"
                                    : "text-muted hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5"
                            )}
                        >
                            {currentLocation === loc && (
                                <motion.span
                                    layoutId="location-pill"
                                    className="absolute inset-0 rounded-full bg-[var(--foreground)]"
                                    style={{ zIndex: -1 }}
                                    transition={{ type: "spring", bounce: 0.15, duration: MotionTokens.timing.medium }}
                                />
                            )}
                            <span className={cn("relative z-10", currentLocation === loc && "text-[var(--background)]")}>
                                {loc}
                            </span>
                        </button>
                    </Magnetic>
                ))}
            </div>
        </div>
    );
}
