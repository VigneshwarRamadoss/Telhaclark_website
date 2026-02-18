"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FluidTypeProps {
    children: string;
    className?: string;
    delay?: number;
}

export default function FluidType({
    children,
    className = "",
    delay = 0
}: FluidTypeProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.span
            initial={{
                letterSpacing: shouldReduceMotion ? "0em" : "0.4em",
                opacity: 0,
                filter: shouldReduceMotion ? "blur(0px)" : "blur(10px)"
            }}
            whileInView={{
                letterSpacing: "0em",
                opacity: 1,
                filter: "blur(0px)"
            }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
                duration: shouldReduceMotion ? 0.6 : 1.5,
                delay,
                ease: shouldReduceMotion ? "linear" : [0.22, 1, 0.36, 1],
            }}
            className={className}
        >
            {children}
        </motion.span>
    );
}
