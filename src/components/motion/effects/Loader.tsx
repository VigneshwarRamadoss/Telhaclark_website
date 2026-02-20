"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

import { MotionTokens } from "../system/MotionTokens";

export default function Loader() {
    const [complete, setComplete] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setComplete(true);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    // Prevent scrolling while loading
    useEffect(() => {
        if (!complete) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [complete]);

    return (
        <AnimatePresence>
            {!complete && (
                <motion.div
                    className="fixed inset-0 z-[999] flex items-center justify-center bg-background text-foreground"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: MotionTokens.timing.long, ease: MotionTokens.ease.architectural }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: MotionTokens.scale.zoomOut }}
                        animate={{ opacity: 1, scale: MotionTokens.scale.base }}
                        transition={{ duration: MotionTokens.timing.long, ease: MotionTokens.ease.architectural }}
                        className="overflow-hidden"
                    >
                        <h1 className="text-[52px] uppercase tracking-[0.4em] font-medium text-center leading-none">
                            Telha Clarke
                        </h1>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
