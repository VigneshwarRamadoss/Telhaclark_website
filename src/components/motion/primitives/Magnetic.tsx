"use client";

import React, { useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticProps {
    children: React.ReactNode;
    className?: string;
    scale?: number;
    amount?: number;
}

export default function Magnetic({
    children,
    className,
    scale = 1,
    amount = 0.2
}: MagneticProps) {
    const ref = useRef<HTMLDivElement>(null);

    // Position motion values
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring configuration
    const config = { damping: 15, stiffness: 150, mass: 0.1 };
    const springX = useSpring(x, config);
    const springY = useSpring(y, config);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current!.getBoundingClientRect();

        // Calculate position relative to center of element
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);

        // Apply magnetic pull (capped at half width/height)
        x.set(middleX * amount);
        y.set(middleY * amount);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            style={{ x: springX, y: springY }}
            whileHover={{ scale }}
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={cn("relative", className)}
        >
            {children}
        </motion.div>
    );
}
