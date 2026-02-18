"use client";

import React, { useEffect } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";

type Theme = "white" | "linen" | "charcoal";

export default function ThemeZone({
    theme,
    children,
    className = ""
}: {
    theme: Theme;
    children: React.ReactNode;
    className?: string;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, {
        amount: 0.3,
        margin: "0px 0px -20% 0px"
    });

    useEffect(() => {
        if (isInView) {
            document.body.classList.remove("theme-white", "theme-linen", "theme-charcoal");
            document.body.classList.add(`theme-${theme}`);
        }
    }, [isInView, theme]);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}
