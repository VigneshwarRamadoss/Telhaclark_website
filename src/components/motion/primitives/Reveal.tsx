"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps {
    children: ReactNode;
    width?: "fit-content" | "100%";
    delay?: number;
    duration?: number;
    y?: number;
}

export const Reveal = ({
    children,
    width = "fit-content",
    delay = 0,
    duration = 0.8,
    y = 20
}: RevealProps) => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div style={{ position: "relative", width, overflow: "hidden" }}>
            <motion.div
                variants={{
                    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : y },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{
                    duration,
                    delay: 0.1 + delay,
                    ease: shouldReduceMotion ? "linear" : [0.22, 1, 0.36, 1]
                }}
            >
                {children}
            </motion.div>
        </div>
    );
};

export const ScaleReveal = ({
    children,
    delay = 0,
    duration = 1.2
}: {
    children: ReactNode;
    delay?: number;
    duration?: number;
}) => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div className="overflow-hidden w-full h-full">
            <motion.div
                variants={{
                    hidden: { scale: shouldReduceMotion ? 1 : 1.1, opacity: 0 },
                    visible: { scale: 1, opacity: 1 },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{
                    duration,
                    delay,
                    ease: shouldReduceMotion ? "linear" : [0.22, 1, 0.36, 1]
                }}
                className="w-full h-full"
            >
                {children}
            </motion.div>
        </div>
    );
};
