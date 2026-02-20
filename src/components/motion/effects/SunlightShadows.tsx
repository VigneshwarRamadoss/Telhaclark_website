"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * SunlightShadows
 * Projects dynamic "sunlight" gradients across the viewport based on the user's local time.
 * Morning = warm golden light from the east (left).
 * Noon    = overhead white wash.
 * Evening = amber/copper from the west (right).
 * Night   = subtle cool moonlight.
 *
 * Mimics how natural light moves across an architectural facade throughout the day.
 */
export default function SunlightShadows() {
    const shouldReduceMotion = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    const hour = useMotionValue(12);
    const smoothHour = useSpring(hour, { damping: 100, stiffness: 20 });

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    useEffect(() => {
        const update = () => {
            const now = new Date();
            const h = now.getHours() + now.getMinutes() / 60;
            hour.set(h);
        };
        update();
        const interval = setInterval(update, 60000); // Update every minute
        return () => clearInterval(interval);
    }, []);

    const lightConfig = useMemo(() => {
        const now = new Date();
        const h = now.getHours();

        if (h >= 6 && h < 10) {
            // Morning — warm golden light from left
            return {
                gradient: "linear-gradient(105deg, rgba(255,183,77,0.08) 0%, transparent 60%)",
                shadowAngle: 105,
                warmth: 0.08,
                label: "GOLDEN HOUR",
            };
        } else if (h >= 10 && h < 14) {
            // Midday — overhead white wash
            return {
                gradient: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 50%)",
                shadowAngle: 180,
                warmth: 0.04,
                label: "ZENITH",
            };
        } else if (h >= 14 && h < 17) {
            // Afternoon — warm from right
            return {
                gradient: "linear-gradient(255deg, rgba(255,160,60,0.07) 0%, transparent 55%)",
                shadowAngle: 255,
                warmth: 0.07,
                label: "AFTERNOON",
            };
        } else if (h >= 17 && h < 20) {
            // Evening — deep amber from west
            return {
                gradient: "linear-gradient(280deg, rgba(255,120,40,0.10) 0%, transparent 50%)",
                shadowAngle: 280,
                warmth: 0.10,
                label: "DUSK",
            };
        } else {
            // Night — cool blue moonlight
            return {
                gradient: "linear-gradient(320deg, rgba(100,140,200,0.05) 0%, transparent 60%)",
                shadowAngle: 320,
                warmth: 0.03,
                label: "LUNAR",
            };
        }
    }, []);

    if (!mounted) return null;

    return (
        <>
            {/* Main ambient light gradient */}
            <div
                className="fixed inset-0 pointer-events-none z-[1] transition-all duration-[5000ms]"
                style={{ background: lightConfig.gradient }}
            />

            {/* Architectural shadow bars — diagonal slats like window blinds */}
            {!shouldReduceMotion && (
                <motion.div
                    className="fixed inset-0 pointer-events-none z-[1] opacity-[0.03]"
                    style={{
                        backgroundImage: `repeating-linear-gradient(
                            ${lightConfig.shadowAngle}deg,
                            transparent,
                            transparent 80px,
                            rgba(0,0,0,0.15) 80px,
                            rgba(0,0,0,0.15) 82px
                        )`,
                    }}
                    animate={{
                        backgroundPosition: ["0px 0px", "20px 20px"],
                    }}
                    transition={{
                        duration: 120, // @guardrail-exception: Ambient loop
                        repeat: Infinity,
                        ease: "linear", // @guardrail-exception: Constant velocity
                    }}
                />
            )}

            {/* Time indicator (visible in corner, architectural detail) */}
            <div className="fixed bottom-6 right-6 z-[2] pointer-events-none hidden md:flex items-center gap-2 opacity-20">
                <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                <span className="text-[8px] font-mono tracking-[0.3em] uppercase">
                    {lightConfig.label}
                </span>
            </div>
        </>
    );
}
