"use client";

import Link from "next/link";
import { Reveal } from "../motion/primitives/Reveal";
import TextReveal from "../motion/primitives/TextReveal";
import MotionImage from "../motion/primitives/MotionImage";
import Magnetic from "../motion/primitives/Magnetic";

export default function Vision() {
    return (
        <section className="py-32 md:py-48 bg-transparent overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="relative grid grid-cols-1 md:grid-cols-12 gap-12 items-center">

                    {/* Layered Image */}
                    <div className="md:col-span-8 md:col-start-1 relative z-0">
                        <div className="md:w-[110%] md:-ml-[5%]"> {/* Slight break out of grid */}
                            <MotionImage
                                src="/Images/Whisk_85943d1d6a8554488394269adf0439deeg.webp"
                                alt="Our Vision"
                                aspectRatio="aspect-[16/9]"
                                cursor="OPEN"
                                shutterDirection="horizontal"
                                parallaxSpeed={0.05}
                                sizes="(max-width: 768px) 100vw, 80vw"
                            />
                        </div>
                    </div>

                    {/* Overlapping Editorial Text */}
                    <div className="md:col-span-6 md:col-start-7 md:-ml-32 relative z-10 pointer-events-none mix-blend-difference md:mix-blend-normal" style={{ color: 'var(--foreground)' }}>
                        <div className="pointer-events-auto"> {/* Restore interactions */}
                            <div className="mb-12">
                                <h1 className="type-fluid-h1 font-light leading-[0.9] tracking-tight font-serif italic flex flex-wrap gap-x-3">
                                    <TextReveal delay={0.4}>Architecture not as a static object,</TextReveal>
                                    <TextReveal delay={0.6} className="text-[var(--muted)]">but as a vessel for</TextReveal>
                                    <span className="w-full"></span> {/* Force line break if needed, though flex-wrap handles flow */}
                                    <TextReveal delay={0.8}>atmosphere,</TextReveal>
                                    <TextReveal delay={0.9}>light,</TextReveal>
                                    <TextReveal delay={1.0}>and life.</TextReveal>
                                </h1>
                            </div>

                            <Reveal delay={0.6}>
                                <Magnetic>
                                    <Link
                                        href="/studio"
                                        className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] border-b border-current pb-2 hover:opacity-50 transition-opacity"
                                        data-cursor="READ"
                                    >
                                        About the Studio
                                    </Link>
                                </Magnetic>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
