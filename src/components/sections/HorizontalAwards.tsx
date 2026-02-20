"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/motion/primitives/Reveal";
import { MotionTokens } from "@/components/motion/system/MotionTokens";

const AWARDS = [
    { year: "2024", title: "AIA National Architecture Award", category: "Residential — New" },
    { year: "2023", title: "World Architecture Festival", category: "House of the Year" },
    { year: "2023", title: "Houses Awards", category: "Best Interior" },
    { year: "2022", title: "Victorian Architecture Medal", category: "Sustainability" },
    { year: "2022", title: "IDEA Awards", category: "Residential Design" },
    { year: "2021", title: "Dezeen Awards", category: "Architecture Project of the Year" },
    { year: "2021", title: "Wallpaper Design Awards", category: "Best Private House" },
    { year: "2020", title: "Dulux Colour Awards", category: "Grand Prix" },
];

export default function HorizontalAwards() {
    const containerRef = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

    return (
        <section
            ref={containerRef}
            className="py-24 md:py-32 overflow-hidden"
            style={{
                background: "var(--background)",
                color: "var(--foreground)",
                borderTop: "1px solid var(--border)",
            }}
        >
            <div className="container mx-auto px-6 mb-12 flex justify-end">
                <Reveal delay={MotionTokens.delay.stagger * 1}>
                    <div className="text-right">
                        <p
                            className="text-[10px] uppercase mb-2"
                            style={{ color: "var(--muted)", letterSpacing: "0.2em" }}
                        >
                            Portfolio Statistics // Award Count
                        </p>
                        <p
                            className="text-4xl font-light font-mono"
                            style={{ opacity: 0.8 }}
                        >
                            {AWARDS.length.toString().padStart(2, "0")}
                        </p>
                    </div>
                </Reveal>
            </div>

            {/* Continuous Linear Stream */}
            <div
                className="w-full"
                style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
            >
                <motion.div style={{ x: reduce ? 0 : x }} className="flex w-max">
                    {[...AWARDS, ...AWARDS].map((award, index) => (
                        <div
                            key={index}
                            className="w-[80vw] md:w-[30vw] flex-shrink-0 p-8 md:p-12 group transition-colors duration-500 relative flex flex-col justify-between h-[40vh] md:h-[50vh]"
                            style={{
                                borderRight: "1px solid var(--border)",
                            }}
                        >
                            <div className="flex justify-between items-start">
                                <span
                                    className="text-[10px] font-mono"
                                    style={{ color: "var(--muted)", opacity: 0.4 }}
                                >
                                    {(index + 1).toString().padStart(2, "0")}
                                </span>
                                <span
                                    className="text-xs font-light uppercase px-2 py-1 rounded-full"
                                    style={{
                                        color: "var(--muted)",
                                        border: "1px solid var(--border)",
                                        letterSpacing: "0.1em",
                                    }}
                                >
                                    {award.year}
                                </span>
                            </div>

                            <div className="mt-auto">
                                <span
                                    className="block text-[10px] uppercase mb-4"
                                    style={{ color: "var(--muted)", letterSpacing: "0.2em", opacity: 0.6 }}
                                >
                                    {award.category}
                                </span>
                                <h3
                                    className="text-2xl md:text-4xl font-serif font-light leading-[1.1] transition-colors"
                                    style={{ color: "var(--foreground)", opacity: 0.8 }}
                                >
                                    {award.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            <div
                className="container mx-auto px-6 mt-8 flex justify-between text-[10px] uppercase tracking-widest"
                style={{ color: "var(--muted)", opacity: 0.3 }}
            >
                <span>Scroll to navigate</span>
                <span>Drag to explore</span>
            </div>
        </section>
    );
}
