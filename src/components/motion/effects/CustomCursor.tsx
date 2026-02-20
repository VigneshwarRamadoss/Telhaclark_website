"use client";

import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function CustomCursor() {
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);
    const [cursorText, setCursorText] = useState("");
    const [isHovering, setIsHovering] = useState(false);

    const springConfig = { damping: 40, stiffness: 300, mass: 0.8 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const cursorTarget = target.closest("[data-cursor]") as HTMLElement;

            if (cursorTarget) {
                setCursorText(cursorTarget.getAttribute("data-cursor") || "");
                setIsHovering(true);
            } else if (
                target.tagName === "A" ||
                target.tagName === "BUTTON" ||
                target.closest("a") ||
                target.closest("button")
            ) {
                setCursorText("");
                setIsHovering(true);
            } else {
                setCursorText("");
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, [mouseX, mouseY]);

    return (
        <div className="fixed inset-0 pointer-events-none z-[999] overflow-hidden">
            <motion.div
                className="fixed top-0 left-0 flex items-center justify-center rounded-full border border-foreground mix-blend-difference"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    width: isHovering ? (cursorText ? 80 : 24) : 8,
                    height: isHovering ? (cursorText ? 80 : 24) : 8,
                    backgroundColor: isHovering ? "var(--foreground)" : "transparent",
                    borderWidth: isHovering ? 0 : 1,
                }}
                transition={{ type: "spring", damping: 30, stiffness: 200 }}
            >
                <AnimatePresence>
                    {cursorText && (
                        <motion.span
                            key={cursorText}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-[8px] uppercase tracking-[0.3em] font-medium"
                            style={{ color: "var(--background)" }}
                        >
                            {cursorText}
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
