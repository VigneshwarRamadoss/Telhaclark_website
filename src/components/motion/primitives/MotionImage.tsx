"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { MotionTokens } from "../system/MotionTokens";
import { cn } from "@/lib/utils";

interface MotionImageProps {
    src: string;
    alt: string;
    fill?: boolean;
    aspectRatio?: string; // Tailwind class e.g. "aspect-[16/10]"
    className?: string;
    priority?: boolean;
    sizes?: string;
    parallaxSpeed?: number;
    shutterDirection?: "horizontal" | "vertical" | "center";
    delay?: number;
    cursor?: string;
}

export default function MotionImage({
    src,
    alt,
    fill = true,
    aspectRatio = "aspect-[16/9]",
    className,
    priority = false,
    sizes = "(max-width: 768px) 100vw, 50vw",
    parallaxSpeed = 0.05,
    shutterDirection = "horizontal",
    delay = 0,
    cursor
}: MotionImageProps) {
    const ref = useRef(null);
    const shouldReduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    // Parallax
    const y = useTransform(
        scrollYProgress,
        [0, 1],
        shouldReduceMotion ? [0, 0] : [-50 * parallaxSpeed * 10, 50 * parallaxSpeed * 10]
    );

    // Shutter Reveal
    const getClipPath = (isInitial: boolean) => {
        if (shouldReduceMotion) return "inset(0% 0% 0% 0%)";
        switch (shutterDirection) {
            case "vertical":
                return isInitial ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 0% 0%)";
            case "horizontal":
                return isInitial ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 0%)";
            case "center":
                return isInitial ? "inset(50% 50% 50% 50%)" : "inset(0% 0% 0% 0%)";
            default:
                return isInitial ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 0% 0%)";
        }
    };

    return (
        <div ref={ref} className={cn("relative overflow-hidden bg-soft", aspectRatio, className)} data-cursor={cursor}>
            <motion.div
                className="w-full h-full relative"
                initial={{ clipPath: getClipPath(true) }}
                whileInView={{ clipPath: getClipPath(false) }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{
                    duration: MotionTokens.timing.long,
                    ease: MotionTokens.ease.architectural,
                    delay: delay,
                }}
            >
                <motion.div className="relative w-full h-[120%] -top-[10%]" style={{ y }}>
                    <Image
                        src={src}
                        alt={alt}
                        fill={fill}
                        priority={priority}
                        sizes={sizes}
                        className={cn("object-cover grayscale hover:grayscale-0 transition-all duration-1000", !fill && "w-full h-full position-relative")}
                    />
                </motion.div>
            </motion.div>
        </div>
    );
}
