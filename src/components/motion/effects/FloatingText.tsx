"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface FloatingTextProps {
    text: string;
    className?: string;
    speed?: number;
    direction?: "left" | "right";
}

export default function FloatingText({
    text,
    className = "",
    speed = 0.3,
    direction = "left",
}: FloatingTextProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const xRange = direction === "left" ? [200, -200] : [-200, 200];
    const x = useTransform(scrollYProgress, [0, 1], xRange.map(v => v * speed));

    // Fade in as it enters, fade out as it leaves
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <div ref={containerRef} className="relative overflow-hidden pointer-events-none select-none">
            <motion.div style={{ x, opacity }} className="whitespace-nowrap">
                <span
                    className={`text-[12vw] md:text-[10vw] font-serif italic font-light uppercase leading-none tracking-tighter text-foreground/15 ${className}`}
                >
                    {text}
                </span>
            </motion.div>
        </div>
    );
}
