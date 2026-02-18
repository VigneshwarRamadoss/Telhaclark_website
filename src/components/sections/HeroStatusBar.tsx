"use client";

import { useState, useEffect } from "react";

export default function HeroStatusBar() {
    const [time, setTime] = useState("");

    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString("en-AU", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
                timeZone: "Australia/Melbourne"
            });
            setTime(timeString);
        };

        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute bottom-8 left-0 w-full px-6 flex justify-between items-end border-b border-white/20 pb-4 z-10 text-white pointer-events-none">
            <div className="flex flex-col space-y-1">
                <span className="text-[10px] font-mono tracking-widest opacity-60 uppercase">Position</span>
                <span className="text-xs font-mono tracking-tighter">37.8136° S, 144.9631° E</span>
            </div>

            <div className="flex flex-col items-center space-y-1">
                <span className="text-[10px] font-mono tracking-widest opacity-60 uppercase">Atmosphere</span>
                <span className="text-xs font-mono tracking-tighter">MELBOURNE, AU — {time}</span>
            </div>

            <div className="flex flex-col items-end space-y-1">
                <span className="text-[10px] font-mono tracking-widest opacity-60 uppercase">Edition</span>
                <span className="text-xs font-mono tracking-tighter">©{new Date().getFullYear()} V.01</span>
            </div>
        </div>
    );
}
