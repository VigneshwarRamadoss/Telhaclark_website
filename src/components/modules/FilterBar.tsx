"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback } from "react";
import { cn } from "@/lib/utils";

const TYPOLOGIES = ["All", "Residential", "Commercial", "Public", "Interior"];
// For now, hardcoding locations. In a real app, this might be dynamic.
const LOCATIONS = ["All", "Melbourne", "Sydney", "Brisbane"];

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
        <div className="flex flex-col md:flex-row items-center gap-x-8 gap-y-2 flex-wrap">
            <div className="flex flex-wrap gap-x-8 gap-y-2">
                <span className="text-xs uppercase tracking-[0.2em] font-medium text-muted mr-4 self-center">Typology</span>
                {TYPOLOGIES.map((typology) => (
                    <button
                        key={typology}
                        onClick={() => handleFilterChange("typology", typology)}
                        className={cn(
                            "text-xs uppercase tracking-[0.1em] transition-colors relative",
                            currentTypology === typology
                                ? "text-black font-medium after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[1px] after:bg-black"
                                : "text-muted hover:text-black"
                        )}
                    >
                        {typology}
                    </button>
                ))}
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-2">
                <span className="text-xs uppercase tracking-[0.2em] font-medium text-muted mr-4 self-center">Location</span>
                {LOCATIONS.map((loc) => (
                    <button
                        key={loc}
                        onClick={() => handleFilterChange("location", loc)}
                        className={cn(
                            "text-xs uppercase tracking-[0.1em] transition-colors relative",
                            currentLocation === loc
                                ? "text-black font-medium after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[1px] after:bg-black"
                                : "text-muted hover:text-black"
                        )}
                    >
                        {loc}
                    </button>
                ))}
            </div>
        </div>
    );
}
