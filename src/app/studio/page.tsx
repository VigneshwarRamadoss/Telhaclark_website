"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import ShutterReveal from "@/components/motion/ShutterReveal";
import ImageParallax from "@/components/motion/ImageParallax";

const TEAM = [
    { name: "Eleanor Telha", role: "Founding Director", image: "/Images/Whisk_d84fe260163656e87104d59696fe04b3eg.webp" },
    { name: "Marcus Clarke", role: "Design Director", image: "/Images/Whisk_d5c49068f094c5190764c58d5a643cc2eg.webp" },
    { name: "Sofia Wren", role: "Senior Architect", image: "/Images/Whisk_ccc7f817c7bb28983e14f5d90d2d4789eg.webp" },
    { name: "James Hartley", role: "Project Architect", image: "/Images/Whisk_d3770aa02385bf5a8314accc6cfcbaf5eg.webp" },
];

const GALLERY = [
    "/Images/Whisk_a3af648942a801ebd0f44c0fdbfe9311eg.webp",
    "/Images/Whisk_aa49e53ae5b7d068ba249d681019039ceg.webp",
    "/Images/Whisk_b560988b9d9d2f0a7b241e2c4aae1401eg.webp",
    "/Images/Whisk_b68a26c9cb80eb79a3842a10d32db254eg.webp",
    "/Images/Whisk_e97d7cd268b6a81a466470c2d597150beg.webp",
    "/Images/Whisk_e3320cabddc11faa3004f51633678af9eg.webp",
];

export default function StudioPage() {
    return (
        <div className="pt-32 pb-20">
            {/* Title + Intro */}
            <section className="container mx-auto px-6 mb-32">
                <TextReveal
                    className="text-[12vw] leading-[0.85] font-light tracking-tighter uppercase mb-16 font-serif"
                >
                    Studio
                </TextReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <ShutterReveal direction="horizontal">
                            <ImageParallax speed={0.08}>
                                <Image
                                    src="/Images/Whisk_85943d1d6a8554488394269adf0439deeg.webp"
                                    alt="Studio Atmosphere"
                                    fill
                                    className="object-cover grayscale"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </ImageParallax>
                        </ShutterReveal>
                    </div>
                    <div className="flex flex-col justify-end space-y-8">
                        <Reveal delay={0.2}>
                            <h2 className="text-2xl font-light tracking-tight">
                                Telha Clarke is a Melbourne-based architecture and interior design practice.
                            </h2>
                        </Reveal>
                        <Reveal delay={0.3}>
                            <div className="text-sm font-light text-muted leading-relaxed space-y-4 max-w-md">
                                <p>
                                    We are driven by a desire to create spaces that are timeless, emotive, and deeply connected to their context. Our approach is collaborative and rigorous, ensuring that every project is a unique reflection of its inhabitants and surroundings.
                                </p>
                                <p>
                                    With a focus on residential, commercial, and hospitality projects, we bring a consistent design philosophy of clarity, craftsmanship, and refined simplicity.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Studio Gallery — Asymmetric Masonry */}
            <section className="container mx-auto px-6 mb-32">
                <div className="border-t border-border pt-20 mb-12">
                    <Reveal>
                        <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-muted mb-12">Studio Life</h3>
                    </Reveal>
                </div>
                <div className="grid grid-cols-12 gap-4 md:gap-6">
                    <div className="col-span-12 md:col-span-7">
                        <ShutterReveal direction="horizontal">
                            <div className="relative aspect-[16/10] overflow-hidden bg-soft" data-cursor="EXPLORE">
                                <ImageParallax speed={0.06}>
                                    <Image src={GALLERY[0]} alt="Studio 1" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" sizes="58vw" />
                                </ImageParallax>
                            </div>
                        </ShutterReveal>
                    </div>
                    <div className="col-span-12 md:col-span-5 md:mt-16">
                        <ShutterReveal direction="vertical" delay={0.1}>
                            <div className="relative aspect-[3/4] overflow-hidden bg-soft" data-cursor="EXPLORE">
                                <ImageParallax speed={0.1}>
                                    <Image src={GALLERY[1]} alt="Studio 2" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" sizes="42vw" />
                                </ImageParallax>
                            </div>
                        </ShutterReveal>
                    </div>
                    <div className="col-span-6 md:col-span-4 md:col-start-2">
                        <ShutterReveal direction="center" delay={0.1}>
                            <div className="relative aspect-square overflow-hidden bg-soft" data-cursor="EXPLORE">
                                <ImageParallax speed={0.08}>
                                    <Image src={GALLERY[2]} alt="Studio 3" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" sizes="33vw" />
                                </ImageParallax>
                            </div>
                        </ShutterReveal>
                    </div>
                    <div className="col-span-6 md:col-span-6 md:col-start-7 md:-mt-12">
                        <ShutterReveal direction="horizontal" delay={0.15}>
                            <div className="relative aspect-[16/9] overflow-hidden bg-soft" data-cursor="EXPLORE">
                                <ImageParallax speed={0.05}>
                                    <Image src={GALLERY[3]} alt="Studio 4" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" sizes="50vw" />
                                </ImageParallax>
                            </div>
                        </ShutterReveal>
                    </div>
                    <div className="col-span-12 md:col-span-8 md:col-start-3">
                        <ShutterReveal direction="center" delay={0.1}>
                            <div className="relative aspect-[21/9] overflow-hidden bg-soft" data-cursor="EXPLORE">
                                <ImageParallax speed={0.04}>
                                    <Image src={GALLERY[4]} alt="Studio 5" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" sizes="66vw" />
                                </ImageParallax>
                            </div>
                        </ShutterReveal>
                    </div>
                    <div className="col-span-12 md:col-span-5">
                        <ShutterReveal direction="vertical" delay={0.05}>
                            <div className="relative aspect-[4/5] overflow-hidden bg-soft" data-cursor="EXPLORE">
                                <ImageParallax speed={0.09}>
                                    <Image src={GALLERY[5]} alt="Studio 6" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" sizes="42vw" />
                                </ImageParallax>
                            </div>
                        </ShutterReveal>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="container mx-auto px-6">
                <div className="border-t border-border pt-20">
                    <Reveal>
                        <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-muted mb-12">Team</h3>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-16">
                        {TEAM.map((member, index) => (
                            <div key={index} className="group">
                                <ShutterReveal direction={index % 2 === 0 ? "vertical" : "horizontal"} delay={index * 0.1}>
                                    <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-soft">
                                        <ImageParallax speed={0.06}>
                                            <Image
                                                src={member.image}
                                                alt={member.name}
                                                fill
                                                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-architectural"
                                                sizes="(max-width: 768px) 100vw, 25vw"
                                            />
                                        </ImageParallax>
                                    </div>
                                </ShutterReveal>
                                <Reveal delay={0.1 + index * 0.05}>
                                    <h4 className="text-sm font-medium">{member.name}</h4>
                                    <span className="text-xs text-muted">{member.role}</span>
                                </Reveal>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
