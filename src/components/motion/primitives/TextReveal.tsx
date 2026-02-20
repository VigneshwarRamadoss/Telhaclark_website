"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import { MotionTokens } from "../system/MotionTokens";

interface TextRevealProps {
    children: string;
    className?: string;
    delay?: number;
    duration?: number;
    stagger?: number;
    type?: "word" | "char" | "line";
    threshold?: number;
}

export default function TextReveal({
    children,
    className = "",
    delay = 0,
    duration = 0.8,
    stagger = MotionTokens.delay.text,
    type = "word",
    threshold = 0.2,
}: TextRevealProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });
    const shouldReduceMotion = useReducedMotion();

    const words = children.split(" ");
    const chars = children.split("");

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: stagger,
                delayChildren: delay,
            },
        },
    };

    const itemVariants = {
        hidden: {
            y: "120%",
            opacity: shouldReduceMotion ? 0 : 1,
        },
        visible: {
            y: "0%",
            opacity: 1,
            transition: {
                duration: duration,
                ease: MotionTokens.ease.textReveal,
            },
        },
    };

    if (type === "char") {
        return (
            <motion.span
                ref={ref}
                className={`inline-block whitespace-nowrap overflow-hidden ${className}`}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                {chars.map((char, i) => (
                    <motion.span
                        key={i}
                        className="inline-block"
                        variants={itemVariants}
                    >
                        {char === " " ? "\u00A0" : char}
                    </motion.span>
                ))}
            </motion.span>
        );
    }

    return (
        <motion.p
            ref={ref}
            className={`inline-flex flex-wrap gap-[0.25em] ${className}`}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            {words.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden relative">
                    <motion.span
                        className="inline-block relative"
                        variants={itemVariants}
                    >
                        {word}
                    </motion.span>
                </span>
            ))}
        </motion.p>
    );
}
