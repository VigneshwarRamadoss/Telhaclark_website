"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ShutterRevealProps {
    children: React.ReactNode;
    direction?: "vertical" | "horizontal" | "center";
    delay?: number;
}

export default function ShutterReveal({ children, direction = "center", delay = 0 }: ShutterRevealProps) {
    const shouldReduceMotion = useReducedMotion();

    const getClipPath = (isInitial: boolean) => {
        if (shouldReduceMotion) return "inset(0% 0% 0% 0%)";
        switch (direction) {
            case "vertical":
                return isInitial ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 0% 0%)";
            case "horizontal":
                return isInitial ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 0%)";
            case "center":
            default:
                return isInitial ? "inset(50% 50% 50% 50%)" : "inset(0% 0% 0% 0%)";
        }
    };

    return (
        <motion.div
            initial={{ clipPath: getClipPath(true), opacity: shouldReduceMotion ? 0 : 1 }}
            whileInView={{ clipPath: getClipPath(false), opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
                duration: shouldReduceMotion ? 0.6 : 1.2,
                ease: shouldReduceMotion ? "linear" : [0.22, 1, 0.36, 1],
                delay: delay,
            }}
            className="w-full h-full overflow-hidden"
        >
            {children}
        </motion.div>
    );
}
