"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { MotionTokens } from "@/components/motion/system/MotionTokens";

interface RevealProps {
    children: ReactNode;
    width?: "fit-content" | "100%";
    delay?: number;
    duration?: number;
    y?: number;
    className?: string;
}

export const Reveal = ({
    children,
    width = "fit-content",
    delay = 0,
    duration = MotionTokens.timing.long,
    y = MotionTokens.distance.md,
    className = "",
}: RevealProps) => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div className={className} style={{ position: "relative", width, overflow: "hidden" }}>
            <motion.div
                variants={{
                    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : y },
                    visible: { opacity: 1, y: 0 }, // @guardrail-exception: Zero state is standard
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{
                    duration,
                    delay: MotionTokens.delay.ui + delay,
                    ease: shouldReduceMotion ? MotionTokens.ease.linear : MotionTokens.ease.architectural,
                }}
            >
                {children}
            </motion.div>
        </div>
    );
};
