"use client";

import Image from "next/image";
import { Reveal } from "../motion/Reveal";
import ShutterReveal from "../motion/ShutterReveal";
import ImageParallax from "../motion/ImageParallax";

export default function Vision() {
    return (
        <section className="py-32 bg-transparent overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                    <div className="md:col-span-7 md:pr-12">
                        <ShutterReveal direction="horizontal">
                            <div className="relative aspect-[16/10] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 ease-architectural border border-white/5" data-cursor="OPEN">
                                <ImageParallax speed={0.05}>
                                    <Image
                                        src="/Images/Whisk_85943d1d6a8554488394269adf0439deeg.webp"
                                        alt="Our Vision"
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 60vw"
                                    />
                                </ImageParallax>
                            </div>
                        </ShutterReveal>
                    </div>
                    <div className="md:col-span-5 md:pl-12">
                        <Reveal delay={0.2}>
                            <h2 className="text-sm uppercase tracking-[0.3em] font-medium text-muted mb-8">
                                Our Vision
                            </h2>
                        </Reveal>
                        <Reveal delay={0.4}>
                            <p className="text-3xl md:text-5xl font-light leading-[1.1] tracking-tight font-serif italic">
                                “We seek to create architecture that transcends its utility to become a vessel for atmosphere and light.”
                            </p>
                        </Reveal>
                        <Reveal delay={0.6}>
                            <div className="mt-12 h-[1px] w-12 bg-black" />
                        </Reveal>
                        <Reveal delay={0.8}>
                            <div className="mt-12">
                                <a href="/studio" className="inline-block border-b border-black pb-1 text-sm uppercase tracking-[0.1em] hover:opacity-50 transition-opacity w-fit" data-cursor="READ">
                                    About the Studio
                                </a>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
