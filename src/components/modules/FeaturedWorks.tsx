"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "../motion/Reveal";
import ShutterReveal from "../motion/ShutterReveal";
import ImageParallax from "../motion/ImageParallax";
import FluidType from "../motion/FluidType";
import BlueprintReveal from "../motion/BlueprintReveal";

const FEATURED = [
    {
        title: "Whisk Residence",
        slug: "whisk-residence",
        typology: "Residential",
        year: "2023",
        image: "/Images/Whisk_07addfe2ab94d8897364eba73ba4ac04eg.webp",
    },
    {
        title: "Coastal Retreat",
        slug: "coastal-retreat",
        typology: "Hospitality",
        year: "2024",
        image: "/Images/Whisk_653853eeba9a0dc91324bc438f86ca1eeg.webp",
    },
    {
        title: "Garden Pavilion",
        slug: "garden-pavilion",
        typology: "Landscape",
        year: "2023",
        image: "/Images/Whisk_999eb19c03e0d4abd614483781228feaeg.webp",
    },
    {
        title: "Monolith Tower",
        slug: "monolith-tower",
        typology: "Commercial",
        year: "2024",
        image: "/Images/Whisk_c1716bed179f048971941e0f957e3a45eg.webp",
    },
];

export default function FeaturedWorks() {
    return (
        <section className="py-32 overflow-hidden">
            <div className="container mx-auto px-6 mb-20">
                <Reveal>
                    <h2 className="text-xs uppercase tracking-[0.3em] font-medium text-muted mb-4">
                        Selected Works
                    </h2>
                </Reveal>
                <Reveal delay={0.1}>
                    <p className="text-4xl md:text-6xl font-serif italic font-light tracking-tight flex flex-col">
                        <FluidType>Recent</FluidType>
                        <FluidType delay={0.2}>Projects</FluidType>
                    </p>
                </Reveal>
            </div>

            {/* Asymmetric Masonry Grid */}
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-12 gap-x-8 gap-y-24">

                    {/* Row 1 — Large left, small right offset */}
                    <div className="col-span-12 md:col-span-7">
                        <Link href={`/work/${FEATURED[0].slug}`} className="group block" data-cursor="VIEW">
                            <BlueprintReveal>
                                <ShutterReveal direction="horizontal">
                                    <div className="relative aspect-[16/10] overflow-hidden bg-soft">
                                        <ImageParallax speed={0.08}>
                                            <Image
                                                src={FEATURED[0].image}
                                                alt={FEATURED[0].title}
                                                fill
                                                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                                                sizes="(max-width: 768px) 100vw, 58vw"
                                            />
                                        </ImageParallax>
                                    </div>
                                </ShutterReveal>
                            </BlueprintReveal>
                            <Reveal delay={0.2}>
                                <div className="mt-6 flex justify-between items-baseline">
                                    <h3 className="text-2xl font-serif italic tracking-tight">{FEATURED[0].title}</h3>
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted">{FEATURED[0].typology} — {FEATURED[0].year}</span>
                                </div>
                            </Reveal>
                        </Link>
                    </div>

                    <div className="col-span-12 md:col-span-4 md:col-start-9 md:mt-32">
                        <Link href={`/work/${FEATURED[1].slug}`} className="group block" data-cursor="VIEW">
                            <ShutterReveal direction="vertical" delay={0.2}>
                                <div className="relative aspect-[3/4] overflow-hidden bg-soft">
                                    <ImageParallax speed={0.12}>
                                        <Image
                                            src={FEATURED[1].image}
                                            alt={FEATURED[1].title}
                                            fill
                                            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    </ImageParallax>
                                </div>
                            </ShutterReveal>
                            <Reveal delay={0.3}>
                                <div className="mt-6">
                                    <h3 className="text-lg font-serif italic tracking-tight">{FEATURED[1].title}</h3>
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted">{FEATURED[1].typology} — {FEATURED[1].year}</span>
                                </div>
                            </Reveal>
                        </Link>
                    </div>

                    {/* Row 2 — Two equal with offset */}
                    <div className="col-span-12 md:col-span-5 md:col-start-2">
                        <Link href={`/work/${FEATURED[2].slug}`} className="group block" data-cursor="VIEW">
                            <ShutterReveal direction="center">
                                <div className="relative aspect-[4/5] overflow-hidden bg-soft">
                                    <ImageParallax speed={0.1}>
                                        <Image
                                            src={FEATURED[2].image}
                                            alt={FEATURED[2].title}
                                            fill
                                            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                                            sizes="(max-width: 768px) 100vw, 42vw"
                                        />
                                    </ImageParallax>
                                </div>
                            </ShutterReveal>
                            <Reveal delay={0.2}>
                                <div className="mt-6 flex justify-between items-baseline">
                                    <h3 className="text-xl font-serif italic tracking-tight">{FEATURED[2].title}</h3>
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted">{FEATURED[2].typology} — {FEATURED[2].year}</span>
                                </div>
                            </Reveal>
                        </Link>
                    </div>

                    <div className="col-span-12 md:col-span-5 md:col-start-8 md:-mt-16">
                        <Link href={`/work/${FEATURED[3].slug}`} className="group block" data-cursor="VIEW">
                            <ShutterReveal direction="horizontal" delay={0.15}>
                                <div className="relative aspect-[16/9] overflow-hidden bg-soft">
                                    <ImageParallax speed={0.06}>
                                        <Image
                                            src={FEATURED[3].image}
                                            alt={FEATURED[3].title}
                                            fill
                                            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                                            sizes="(max-width: 768px) 100vw, 42vw"
                                        />
                                    </ImageParallax>
                                </div>
                            </ShutterReveal>
                            <Reveal delay={0.2}>
                                <div className="mt-6 flex justify-between items-baseline">
                                    <h3 className="text-xl font-serif italic tracking-tight">{FEATURED[3].title}</h3>
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted">{FEATURED[3].typology} — {FEATURED[3].year}</span>
                                </div>
                            </Reveal>
                        </Link>
                    </div>

                </div>
            </div>

            {/* View All Link */}
            <div className="container mx-auto px-6 mt-24 text-center">
                <Reveal>
                    <Link
                        href="/works"
                        className="inline-block border-b border-black pb-1 text-sm uppercase tracking-[0.15em] hover:opacity-50 transition-opacity"
                        data-cursor="OPEN"
                    >
                        View All Works
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}
