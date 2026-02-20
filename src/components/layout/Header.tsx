"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Magnetic from "../motion/primitives/Magnetic";
import { MotionTokens } from "../motion/system/MotionTokens";

export default function Header() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [time, setTime] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);

        const updateClock = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString("en-AU", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: false,
                    timeZone: "Australia/Melbourne",
                })
            );
        };

        updateClock();
        const interval = setInterval(updateClock, 1000);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            clearInterval(interval);
        };
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-architectural",
                isScrolled ? "bg-[var(--background)] border-b border-[var(--border)]" : "bg-transparent"
            )}
            style={{
                transitionDuration: `${MotionTokens.timing.medium}s`,
            }}
        >
            {/* Desktop Layout: 5 Zones */}
            <div className="hidden md:grid grid-cols-5 items-end px-6 py-4 w-full">

                {/* Zone 1: Position (Far Left) */}
                <div className="flex flex-col space-y-1 justify-end">
                    <span
                        className="text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: "var(--hero-muted)" }}
                    >
                        Position
                    </span>
                    <span className="text-xs font-mono tracking-tighter leading-none whitespace-nowrap">
                        37.8136° S, 144.9631° E
                    </span>
                </div>

                {/* Zone 2: Edition (Mid Left) */}
                <div className="flex flex-col space-y-1 items-start pl-8 justify-end">
                    <span
                        className="text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: "var(--hero-muted)" }}
                    >
                        Edition
                    </span>
                    <span className="text-xs font-mono tracking-tighter leading-none whitespace-nowrap">
                        ©{new Date().getFullYear()} V.01
                    </span>
                </div>

                {/* Zone 3: Brand (Center) */}
                <div className="flex justify-center items-end pb-[2px]">
                    <Magnetic>
                        <Link
                            href="/"
                            className="text-2xl font-light tracking-tighter hover:opacity-70 transition-opacity leading-none whitespace-nowrap"
                        >
                            TELHA CLARKE
                        </Link>
                    </Magnetic>
                </div>

                {/* Zone 4: Atmosphere (Mid Right) */}
                <div className="flex flex-col space-y-1 items-end pr-8 justify-end">
                    <span
                        className="text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: "var(--hero-muted)" }}
                    >
                        Atmosphere
                    </span>
                    <span className="text-xs font-mono tracking-tighter leading-none whitespace-nowrap">
                        MELBOURNE, AU — {time}
                    </span>
                </div>

                {/* Zone 5: Navigation (Far Right) */}
                <div className="flex justify-end items-end pb-[2px]">
                    <nav className="flex items-center space-x-6 lg:space-x-8">
                        {["Works", "Studio", "Process", "Contact"].map((item) => {
                            const href = `/${item.toLowerCase()}`;
                            const isActive =
                                pathname === href ||
                                (item === "Works" && pathname.startsWith("/work/"));

                            return (
                                <Magnetic key={item}>
                                    <Link
                                        href={href}
                                        className={cn(
                                            "text-[10px] uppercase transition-all relative leading-none",
                                            isActive
                                                ? "opacity-100 after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[1px] after:bg-current"
                                                : "opacity-60 hover:opacity-100"
                                        )}
                                        style={{ letterSpacing: "0.2em" }}
                                    >
                                        {item}
                                    </Link>
                                </Magnetic>
                            );
                        })}
                    </nav>
                </div>
            </div>

            {/* Mobile Layout: Simple Brand + Burger */}
            <div className="md:hidden flex justify-between items-center px-6 py-4">
                <Link
                    href="/"
                    className="text-xl font-light tracking-tighter hover:opacity-70 transition-opacity"
                >
                    TELHA CLARKE
                </Link>

                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="p-2 -mr-2"
                    aria-label="Toggle Menu"
                    style={{ color: "inherit" }}
                >
                    <div className="w-6 h-4 flex flex-col justify-between items-end">
                        <span
                            className={cn(
                                "w-full h-[1px] bg-current transition-all",
                                isMenuOpen && "rotate-45 translate-y-[7.5px]"
                            )}
                        />
                        <span
                            className={cn(
                                "w-4 h-[1px] bg-current transition-all",
                                isMenuOpen && "opacity-0"
                            )}
                        />
                        <span
                            className={cn(
                                "w-full h-[1px] bg-current transition-all",
                                isMenuOpen && "-rotate-45 -translate-y-[7.5px]"
                            )}
                        />
                    </div>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={cn(
                    "fixed inset-0 z-[60] flex flex-col justify-center items-center transition-all",
                    isMenuOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none translate-y-4"
                )}
                style={{
                    background: "var(--background)",
                    color: "var(--foreground)",
                    transitionDuration: `${MotionTokens.timing.slow}s`,
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
            >
                <button
                    onClick={() => setIsMenuOpen(false)}
                    className="absolute top-8 right-6 p-2"
                    style={{ color: "var(--foreground)" }}
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                    >
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>

                <nav className="flex flex-col items-center space-y-8 text-center uppercase tracking-[0.22em]">
                    {["Works", "Studio", "Process", "Contact"].map((item) => (
                        <Link
                            key={item}
                            href={`/${item.toLowerCase()}`}
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl font-light hover:text-[var(--muted)] transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                    {/* Tiny Mobile HUD info in Menu */}
                    <div className="pt-12 flex flex-col items-center gap-4 opacity-50">
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Position</span>
                        <span className="text-xs font-mono">37.8136° S, 144.9631° E</span>
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground mt-4">Atmosphere</span>
                        <span className="text-xs font-mono">MELBOURNE, AU — {time}</span>
                    </div>
                </nav>
            </div>
        </header>
    );
}
