"use client";

import dynamic from "next/dynamic";

const Loader = dynamic(() => import("@/components/motion/Loader"), { ssr: false });
const GrainOverlay = dynamic(() => import("@/components/motion/GrainOverlay"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/motion/CustomCursor"), { ssr: false });
const ApertureTransition = dynamic(() => import("@/components/motion/ApertureTransition"), { ssr: false });
const SunlightShadows = dynamic(() => import("@/components/motion/SunlightShadows"), { ssr: false });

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
