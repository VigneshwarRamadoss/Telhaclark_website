"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import AtmosphericBackground from "../effects/AtmosphericBackground";

// Dynamic Imports for Heavy Effects - EXACT filenames from list_dir audit
const GrainOverlay = dynamic(() => import("@/components/motion/effects/GrainOverlay"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/motion/effects/CustomCursor"), { ssr: false });
const SunlightShadows = dynamic(() => import("@/components/motion/effects/SunlightShadows"), { ssr: false });
const ApertureTransition = dynamic(() => import("@/components/motion/transitions/ApertureTransition"), { ssr: false });
const Loader = dynamic(() => import("@/components/motion/effects/Loader"), { ssr: false });

type AtmosphereProps = {
    grain?: boolean;
    cursor?: boolean;
    sunlight?: boolean;
    blobs?: boolean;
    loader?: boolean;
    aperture?: boolean;
};

export default function Atmosphere({
    grain = true,
    cursor = true,
    sunlight = true,
    blobs = true,
    loader = true,
    aperture = true,
}: AtmosphereProps) {
    const shouldReduceMotion = useReducedMotion();

    // Reduced Motion Overrides (System Guardrail)
    const showGrain = grain && !shouldReduceMotion;
    const showSunlight = sunlight && !shouldReduceMotion;

    return (
        <>
            {blobs && <AtmosphericBackground />}
            {showGrain && <GrainOverlay />}
            {showSunlight && <SunlightShadows />}
            {cursor && <CustomCursor />}
            {loader && <Loader />}
            {aperture && <ApertureTransition />}
        </>
    );
}
