"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/primitives/Reveal";
import TextReveal from "@/components/motion/primitives/TextReveal";
import { useScroll, useTransform, motion, useSpring, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { MotionTokens } from "@/components/motion/system/MotionTokens";
import Magnetic from "../motion/primitives/Magnetic";

export default function Hero() {
    const containerRef = useRef<HTMLElement | null>(null);
    const reduce = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const imageY = useTransform(
        scrollYProgress,
        [0, 1],
        reduce ? ["0%", "0%"] : ["0%", "20%"]
    );

    const imageScale = useTransform(
        scrollYProgress,
        [0, 1],
        reduce ? [1, 1] : [1.08, 1]
    );

    const smoothY = useSpring(imageY, MotionTokens.spring.hero);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen grid grid-rows-[auto,1fr,auto] pb-12 px-6 overflow-hidden"
            style={{
                background: "var(--background)",
                color: "var(--hero-fg)",
            }}
        >
            {/* Background Image Container */}
            <motion.div
                className="absolute inset-0 z-0 overflow-hidden"
                style={{ y: reduce ? 0 : smoothY, scale: imageScale }}
                initial={reduce ? { opacity: 0 } : { scale: MotionTokens.scale.zoomIn, opacity: 0 }}
                animate={reduce ? { opacity: 1 } : { scale: 1.06, opacity: 1 }} // @guardrail-exception: Specific architectural scale
                transition={{
                    duration: MotionTokens.timing.long,
                    ease: MotionTokens.ease.architectural,
                }}
            >
                <Image
                    src="/Images/Whisk_7fd211fa53f44c0869c4331bd9ac8f3ddr.webp"
                    alt="Telha Clarke Architecture"
                    fill
                    className="object-cover"
                    style={{
                        filter: `brightness(var(--hero-image-brightness)) saturate(var(--hero-image-saturation))`,
                    }}
                    priority
                    sizes="100vw"
                />

                {/* Visual Overlay Layer (Aesthetic Depth) */}
                <div
                    className="absolute inset-0 z-[1] pointer-events-none"
                    style={{
                        background: "var(--hero-overlay)",
                        opacity: 1
                    }}
                />

                {/* Noise/Grain Specific to Hero for depth */}
                <div
                    className="absolute inset-0 z-[2] pointer-events-none"
                    style={{
                        opacity: 'var(--noise-opacity)',
                        background: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")'
                    }}
                />
            </motion.div>


            {/* Row 1: Top Spacer (Replaces Status Bar) */}
            <div className="relative z-20 pt-32">
                {/* Content pushed down by fixed header */}
            </div>

            {/* Row 2: Center (Empty space for visual focus) */}
            <div className="relative z-0" />

            {/* Row 3: Bottom Info Grid */}
            <div className="relative z-10 w-full container mx-auto">
                <div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end pt-12"
                >
                    <div className="hidden md:block">
                        <Reveal delay={MotionTokens.delay.stagger * 0}>
                            <span
                                className="text-[10px] uppercase font-mono tracking-[0.4em]"
                                style={{ color: "var(--hero-muted)" }}
                            >
                                Est. 2020 — Melbourne
                            </span>
                        </Reveal>
                    </div>

                    <div className="md:text-center">
                        <p
                            className="text-xs md:text-sm font-light uppercase max-w-xs mx-auto tracking-[0.4em]"
                            style={{ color: "var(--hero-muted)" }}
                        >
                            <TextReveal
                                delay={MotionTokens.delay.stagger * 1}
                                type="char"
                                stagger={0.03}
                            >
                                Architecture & Interior Design
                            </TextReveal>
                        </p>
                    </div>

                    <div className="flex flex-col items-end">
                        <Reveal delay={MotionTokens.delay.stagger * 2}>
                            <Magnetic>
                                <div
                                    className="flex flex-col items-end text-[10px] uppercase group cursor-pointer"
                                    style={{ color: "var(--hero-muted)", letterSpacing: "0.25em" }}
                                    data-cursor="EXPLORE"
                                >
                                    <span className="mb-2 group-hover:opacity-100 opacity-80 transition-opacity">
                                        Explore
                                    </span>

                                    <motion.div
                                        className="w-[1px]"
                                        style={{ background: "var(--hero-border)", height: 32 }}
                                        initial={reduce ? undefined : { height: 0 }}
                                        animate={reduce ? undefined : { height: 32 }}
                                        transition={{
                                            duration: MotionTokens.timing.medium,
                                            delay: MotionTokens.delay.ui,
                                            ease: MotionTokens.ease.architectural,
                                        }}
                                    >
                                        <motion.div
                                            className="w-full"
                                            style={{ background: "var(--hero-fg)", height: "50%" }}
                                            animate={
                                                reduce ? undefined : { y: [0, 16, 0] }
                                            }
                                            transition={{
                                                duration: MotionTokens.timing.long,
                                                repeat: reduce ? 0 : Infinity,
                                                ease: MotionTokens.ease.architectural,
                                            }}
                                        />
                                    </motion.div>
                                </div>
                            </Magnetic>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
