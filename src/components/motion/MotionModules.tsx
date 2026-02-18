"use client";

import dynamic from "next/dynamic";

const Loader = dynamic(() => import("@/components/motion/effects/Loader"), { ssr: false });
const GrainOverlay = dynamic(() => import("@/components/motion/effects/GrainOverlay"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/motion/effects/CustomCursor"), { ssr: false });
const ApertureTransition = dynamic(() => import("@/components/motion/transitions/ApertureTransition"), { ssr: false });
const SunlightShadows = dynamic(() => import("@/components/motion/effects/SunlightShadows"), { ssr: false });

export default function MotionModules() {
    return (
        <>
            <GrainOverlay />
            <SunlightShadows />
            <CustomCursor />
            <Loader />
            <ApertureTransition />
        </>
    );
}
