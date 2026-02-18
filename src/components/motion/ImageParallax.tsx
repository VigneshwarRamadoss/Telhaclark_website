"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ImageParallaxProps {
    children: React.ReactNode;
    speed?: number;
}

export default function ImageParallax({ children, speed = 0.2 }: ImageParallaxProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}%`, `${speed * 100}%`]);

    return (
        <div ref={containerRef} className="relative w-full h-full overflow-hidden">
            <motion.div style={{ y }} className="relative w-full h-[120%] -top-[10%]">
                {children}
            </motion.div>
        </div>
    );
}
