"use client";

import { Reveal } from "../motion/primitives/Reveal";

interface SectionHeaderProps {
    index: string;
    title: string;
    description?: string;
    className?: string;
}

export default function SectionHeader({ index, title, description, className = "" }: SectionHeaderProps) {
    return (
        <div className={`container mx-auto px-6 mb-24 md:flex md:items-start md:justify-between grid gap-8 ${className}`}>
            <div className="flex items-start gap-8">
                <Reveal>
                    <span className="text-[10px] font-mono tracking-widest opacity-40 uppercase">
                        [{index}]
                    </span>
                </Reveal>
                <div>
                    <Reveal delay={0.1}>
                        <h2 className="text-xs uppercase tracking-[0.3em] font-medium mb-4">
                            {title}
                        </h2>
                    </Reveal>
                    {description && (
                        <Reveal delay={0.2}>
                            <p className="text-sm font-light text-muted max-w-xs leading-relaxed">
                                {description}
                            </p>
                        </Reveal>
                    )}
                </div>
            </div>

            <Reveal delay={0.3}>
                <div className="hidden md:block">
                    <div className="w-32 h-[1px] bg-current opacity-10 mb-4" />
                    <span className="text-[10px] font-mono opacity-30 uppercase tracking-[0.2em]">
                        Architectural Dossier // v1.0
                    </span>
                </div>
            </Reveal>
        </div>
    );
}
