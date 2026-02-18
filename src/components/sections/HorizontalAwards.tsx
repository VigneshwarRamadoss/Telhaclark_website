"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "../motion/primitives/Reveal";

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

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const x = useTransform(scrollYProgress, [0, 1], ["5%", "-40%"]);

    return (
        <section ref={containerRef} className="py-32 overflow-hidden bg-black text-white">
            <div className="container mx-auto px-6 mb-16">
                <Reveal>
                    <h2 className="text-xs uppercase tracking-[0.3em] font-medium text-white/50 mb-4">
                        Recognition
                    </h2>
                </Reveal>
                <Reveal delay={0.1}>
                    <p className="text-4xl md:text-6xl font-serif italic font-light tracking-tight">
                        Selected Awards
                    </p>
                </Reveal>
            </div>

            <motion.div style={{ x }} className="flex gap-0">
                {AWARDS.map((award, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0 w-[400px] md:w-[500px] border-l border-white/15 px-10 py-8 group hover:bg-white/5 transition-colors duration-500"
                        data-cursor="OPEN"
                    >
                        <span className="block text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-medium">
                            {award.year}
                        </span>
                        <h3 className="text-xl md:text-2xl font-serif italic font-light leading-tight mb-3 group-hover:text-white transition-colors">
                            {award.title}
                        </h3>
                        <span className="text-xs uppercase tracking-[0.15em] text-white/30">
                            {award.category}
                        </span>
                    </div>
                ))}
            </motion.div>
        </section>
    );
}
