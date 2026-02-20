"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTransitionContext } from "@/components/motion/transitions/TransitionContext";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import Image from "next/image";

import { MotionTokens } from "../system/MotionTokens";

const APERTURE_DURATION = MotionTokens.timing.slow;
const EASE = MotionTokens.ease.architectural;

export default function ApertureTransition() {
    const { isTransitioning, projectImage, imageRect, endTransition } = useTransitionContext();
    const pathname = usePathname();
    const prevPathname = useRef(pathname);

    // End transition when route actually changes
    useEffect(() => {
        if (prevPathname.current !== pathname && isTransitioning) {
            // Small delay to let the new page mount before we open the shutter
            const timer = setTimeout(() => endTransition(), 100);
            return () => clearTimeout(timer);
        }
        prevPathname.current = pathname;
    }, [pathname, isTransitioning, endTransition]);

    return (
        <AnimatePresence>
            {isTransitioning && (
                <>
                    {/* Left Shutter */}
                    <motion.div
                        className="fixed inset-y-0 left-0 w-1/2 z-[9998]"
                        style={{ backgroundColor: "var(--foreground)" }}
                        initial={{ x: "-100%" }}
                        animate={{ x: "0%" }}
                        exit={{ x: "-100%" }}
                        transition={{ duration: APERTURE_DURATION, ease: EASE }}
                    />

                    {/* Right Shutter */}
                    <motion.div
                        className="fixed inset-y-0 right-0 w-1/2 z-[9998]"
                        style={{ backgroundColor: "var(--foreground)" }}
                        initial={{ x: "100%" }}
                        animate={{ x: "0%" }}
                        exit={{ x: "100%" }}
                        transition={{ duration: APERTURE_DURATION, ease: EASE }}
                    />

                    {/* Portal Image Morph Overlay */}
                    {projectImage && imageRect && (
                        <motion.div
                            className="fixed z-[9999] overflow-hidden"
                            initial={{
                                top: imageRect.top,
                                left: imageRect.left,
                                width: imageRect.width,
                                height: imageRect.height,
                                borderRadius: "0px",
                            }}
                            animate={{
                                top: 0,
                                left: 0,
                                width: "100vw",
                                height: "100vh",
                                borderRadius: "0px",
                            }}
                            exit={{ opacity: 0 }}
                            transition={{
                                duration: APERTURE_DURATION + 0.2,
                                ease: EASE,
                                delay: APERTURE_DURATION * 0.3,
                            }}
                        >
                            <Image
                                src={projectImage}
                                alt="Project transition"
                                fill
                                className="object-cover"
                                priority
                            />
                        </motion.div>
                    )}

                    {/* Center Line (Aperture Join) */}
                    <motion.div
                        className="fixed top-0 left-1/2 -translate-x-1/2 w-[1px] h-full z-[9999]"
                        style={{ backgroundColor: "var(--background)", opacity: 0.3 }}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        exit={{ scaleY: 0 }}
                        transition={{ duration: APERTURE_DURATION * 0.6, ease: EASE }}
                    />

                    {/* Center Iris Overlay (Aperture Effect) */}
                    <motion.div
                        className="fixed inset-0 z-[10001] pointer-events-none flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="w-[200vmax] h-[200vmax] bg-foreground relative flex items-center justify-center"
                            style={{
                                clipPath: "polygon(50% 50%, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%)",
                            }}
                            initial={{ clipPath: "circle(0% at 50% 50%)" }}
                            animate={{ clipPath: "circle(100% at 50% 50%)" }}
                            exit={{ clipPath: "circle(0% at 50% 50%)" }}
                            transition={{ duration: APERTURE_DURATION, ease: EASE }}
                        >
                            {/* Inner Iris Blades (Visual Texture) */}
                            <svg className="w-full h-full opacity-10" viewBox="0 0 100 100">
                                {[...Array(8)].map((_, i) => (
                                    <line
                                        key={i}
                                        x1="50" y1="50"
                                        x2={50 + 50 * Math.cos((i * Math.PI) / 4)}
                                        y2={50 + 50 * Math.sin((i * Math.PI) / 4)}
                                        stroke="var(--background)"
                                        strokeWidth="0.5"
                                    />
                                ))}
                            </svg>
                        </motion.div>
                    </motion.div>

                    {/* Status Text */}
                    <motion.div
                        className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[10002] font-mono text-[10px] tracking-[0.4em] uppercase"
                        style={{ color: "var(--background)" }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ delay: APERTURE_DURATION * 0.4, duration: 0.4 }}
                    >
                        Negotiating Space
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
