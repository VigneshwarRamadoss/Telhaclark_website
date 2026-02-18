"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTransitionContext } from "@/components/motion/transitions/TransitionContext";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import Image from "next/image";

const APERTURE_DURATION = 0.8;
const EASE = [0.76, 0, 0.24, 1] as const;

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

                    {/* Status Text */}
                    <motion.div
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[10000] font-mono text-[10px] tracking-[0.3em] uppercase"
                        style={{ color: "var(--background)" }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ delay: APERTURE_DURATION * 0.5, duration: 0.3 }}
                    >
                        Loading Project
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
