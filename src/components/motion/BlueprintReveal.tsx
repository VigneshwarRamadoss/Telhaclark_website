"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface BlueprintRevealProps {
    children: React.ReactNode;
    className?: string;
}

export default function BlueprintReveal({ children, className = "" }: BlueprintRevealProps) {
    const [isHovered, setIsHovered] = useState(false);
    const prefersReducedMotion = useReducedMotion();

    return (
        <div
            className={`relative overflow-hidden group ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Main Content (Image) */}
            <motion.div
                animate={{
                    opacity: isHovered ? 0.2 : 1,
                    scale: prefersReducedMotion ? 1 : (isHovered ? 1.05 : 1),
                    filter: isHovered ? "grayscale(1) contrast(1.2)" : "grayscale(0.5) contrast(1)"
                }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
                {children}
            </motion.div>

            {/* Blueprint Overlay */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
                        className="absolute inset-0 pointer-events-none z-10"
                    >
                        {/* Technical Grid Pattern */}
                        <div className="absolute inset-0 opacity-20"
                            style={{
                                backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
                                backgroundSize: '40px 40px'
                            }}
                        />

                        {/* SVG Blueprint Lines */}
                        <svg className="w-full h-full p-8" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <motion.path
                                d="M 10 10 L 90 10 L 90 90 L 10 90 Z M 10 30 L 90 30 M 10 60 L 90 60 M 40 10 L 40 90 M 70 10 L 70 90"
                                fill="none"
                                stroke="white"
                                strokeWidth="0.1"
                                initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: prefersReducedMotion ? 0 : 1.5, ease: "easeInOut" }}
                            />
                            <motion.circle cx="40" cy="30" r="1.5" stroke="white" strokeWidth="0.1" fill="none" initial={{ scale: prefersReducedMotion ? 1 : 0 }} animate={{ scale: 1 }} transition={{ delay: prefersReducedMotion ? 0 : 0.5 }} />
                            <motion.circle cx="70" cy="60" r="1.5" stroke="white" strokeWidth="0.1" fill="none" initial={{ scale: prefersReducedMotion ? 1 : 0 }} animate={{ scale: 1 }} transition={{ delay: prefersReducedMotion ? 0 : 0.7 }} />

                            <text x="42" y="28" fill="white" fontSize="1.5" fontFamily="monospace" className="opacity-60">REF. 04-A</text>
                            <text x="72" y="58" fill="white" fontSize="1.5" fontFamily="monospace" className="opacity-60">SEC. B-B</text>
                        </svg>

                        {/* Redline accent */}
                        <motion.div
                            className="absolute top-1/4 left-1/4 w-1/2 h-[1px] bg-red-500 opacity-40 origin-left"
                            initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 1, delay: prefersReducedMotion ? 0 : 0.3 }}
                        />
                        <div className="absolute top-[26%] left-[26%] text-[8px] font-mono text-red-400 opacity-60">12.450m</div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Corner Bracket Accents */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/40 z-20" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/40 z-20" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/40 z-20" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/40 z-20" />
        </div>
    );
}
