"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Magnetic from "../motion/Magnetic";

export default function Header() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-architectural overflow-hidden",
                isScrolled ? "py-4 glass border-b border-white/10 text-foreground" : "py-8 bg-transparent text-white"
            )}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Magnetic>
                    <Link href="/" className="text-xl font-light tracking-tighter hover:opacity-70 transition-opacity">
                        TELHA CLARKE
                    </Link>
                </Magnetic>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-12">
                    {['Works', 'Studio', 'Process', 'Contact'].map((item) => {
                        const href = `/${item.toLowerCase()}`;
                        const isActive = pathname === href || (item === 'Works' && pathname.startsWith('/work/'));

                        return (
                            <Magnetic key={item}>
                                <Link
                                    href={href}
                                    className={cn(
                                        "text-[11px] uppercase tracking-[0.2em] font-medium transition-all p-2 relative",
                                        isActive ? "opacity-100 after:absolute after:-bottom-0.5 after:left-2 after:right-2 after:h-[1px] after:bg-current" : "opacity-60 hover:opacity-100"
                                    )}
                                >
                                    {item}
                                </Link>
                            </Magnetic>
                        );
                    })}
                </nav>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden p-2 -mr-2"
                    aria-label="Toggle Menu"
                >
                    <div className="w-6 h-4 flex flex-col justify-between items-end">
                        <span className={cn("w-full h-[1px] bg-current transition-all", isMenuOpen && "rotate-45 translate-y-[7.5px]")} />
                        <span className={cn("w-4 h-[1px] bg-current transition-all", isMenuOpen && "opacity-0")} />
                        <span className={cn("w-full h-[1px] bg-current transition-all", isMenuOpen && "-rotate-45 -translate-y-[7.5px]")} />
                    </div>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={cn(
                    "fixed inset-0 bg-white z-[60] flex flex-col justify-center items-center transition-all duration-700 ease-architectural",
                    isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none translate-y-4"
                )}
            >
                <button
                    onClick={() => setIsMenuOpen(false)}
                    className="absolute top-8 right-6 p-2"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>

                <nav className="flex flex-col items-center space-y-8 text-center uppercase tracking-[0.3em]">
                    {['Works', 'Studio', 'Process', 'Contact'].map((item) => (
                        <Link
                            key={item}
                            href={`/${item.toLowerCase()}`}
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl font-light hover:text-muted transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}
