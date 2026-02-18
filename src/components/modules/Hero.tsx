"use client";

import Image from "next/image";
import { Reveal } from "../motion/Reveal";
import HeroStatusBar from "./HeroStatusBar";
import FluidType from "../motion/FluidType";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

    return (
        <section ref={containerRef} className="relative w-full h-screen flex items-end pb-24 px-6 overflow-hidden bg-black">
            {/* Background Image */}
            <motion.div
                className="absolute inset-0 z-0"
                style={{ y: imageY }}
            >
                <Image
                    src="/Images/Whisk_7fd211fa53f44c0869c4331bd9ac8f3ddr.webp"
                    alt="Telha Clarke Architecture"
                    fill
                    className="object-cover brightness-[0.7] saturate-[0.8]"
                    priority
                    sizes="100vw"
                />
            </motion.div>

            {/* Simpler Gradient overlay */}
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Content */}
            <div className="relative z-10 w-full container mx-auto text-white">
                <h1 className="text-[12vw] leading-[0.8] font-light tracking-tighter uppercase font-serif flex flex-col mb-12">
                    <FluidType>Telha</FluidType>
                    <FluidType delay={0.2} className="italic">Clarke</FluidType>
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end border-t border-white/20 pt-8">
                    <Reveal delay={0.6}>
                        <p className="max-w-sm text-sm md:text-base font-light text-white/80 leading-relaxed uppercase tracking-widest">
                            Architecture & Interior Design Studio creating spaces of enduring quality and refined simplicity.
                        </p>
                    </Reveal>
                    <Reveal delay={0.4}>
                        <div className="hidden md:flex flex-col items-end text-[10px] uppercase tracking-[0.3em] text-white/50">
                            <span>Scroll to Explore</span>
                        </div>
                    </Reveal>
                </div>
            </div>

            <HeroStatusBar />
        </section>
    );
}
