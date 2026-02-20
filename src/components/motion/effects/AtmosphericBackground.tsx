"use client";

import { useEffect, useState } from "react";

export default function AtmosphericBackground() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Use timeout to avoid synchronous setState in effect (lint rule)
        const timer = setTimeout(() => setMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    if (!mounted) return null;

    return (
        <div className="atmospheric-background">
            {/* Blob 1 */}
            <div
                className="absolute w-[50vw] h-[50vw] rounded-full blur-[120px] opacity-40 animate-pulse"
                style={{
                    backgroundColor: "var(--blob-1)",
                    top: "-10%",
                    left: "-10%",
                    animationDuration: "8s"
                }}
            />
            {/* Blob 2 */}
            <div
                className="absolute w-[60vw] h-[60vw] rounded-full blur-[140px] opacity-30 animate-pulse"
                style={{
                    backgroundColor: "var(--blob-2)",
                    bottom: "-20%",
                    right: "-10%",
                    animationDelay: "1s",
                    animationDuration: "12s"
                }}
            />
            {/* Blob 3 */}
            <div
                className="absolute w-[40vw] h-[40vw] rounded-full blur-[100px] opacity-20 animate-pulse"
                style={{
                    backgroundColor: "var(--blob-3)",
                    top: "30%",
                    left: "40%",
                    animationDelay: "2s",
                    animationDuration: "10s"
                }}
            />
        </div>
    );
}
