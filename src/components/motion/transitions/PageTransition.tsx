"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

import { MotionTokens } from "../system/MotionTokens";

export default function PageTransition({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    return (
        <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
                duration: MotionTokens.timing.medium,
                delay: MotionTokens.delay.ui,
                ease: MotionTokens.ease.architectural
            }}
        >
            {children}
        </motion.div>
    );
}
