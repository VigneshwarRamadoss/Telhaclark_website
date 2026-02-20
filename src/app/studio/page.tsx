"use client";

import { Reveal } from "@/components/motion/primitives/Reveal";
import TextReveal from "@/components/motion/primitives/TextReveal";
import MotionImage from "@/components/motion/primitives/MotionImage";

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
        <div className="pt-32 pb-40">
            {/* Title + Intro */}
            <section className="container mx-auto px-6 mb-48">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 border-b border-border pb-12">
                    <TextReveal
                        className="text-[14vw] md:text-[10vw] leading-[0.8] font-light tracking-tighter uppercase font-serif"
                    >
                        Studio
                    </TextReveal>
                    <Reveal delay={0.3} className="md:max-w-xs mt-8 md:mt-0">
                        <div className="text-[10px] uppercase tracking-[0.3em] text-muted font-medium mb-4">Perspective 01</div>
                        <p className="text-sm font-light leading-relaxed">
                            Establishing a dialogue between the built environment and the human experience.
                        </p>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">
                    <div className="md:col-span-8">
                        <MotionImage
                            src="/Images/Whisk_85943d1d6a8554488394269adf0439deeg.webp"
                            alt="Studio Atmosphere"
                            aspectRatio="aspect-[16/9]"
                            shutterDirection="horizontal"
                            parallaxSpeed={0.06}
                            sizes="(max-width: 1024px) 100vw, 66vw"
                        />
                    </div>
                    <div className="md:col-span-4 flex flex-col justify-end">
                        <Reveal delay={0.4}>
                            <h2 className="text-3xl md:text-4xl font-light tracking-tight leading-tight mb-8">
                                Architecture rooted in <span className="italic font-serif">atmosphere</span> and clarity.
                            </h2>
                        </Reveal>
                        <Reveal delay={0.5}>
                            <div className="space-y-6">
                                <p className="text-sm font-light text-muted leading-relaxed">
                                    Telha Clarke is a Melbourne-based practice dedicated to the art of refined simplicity. We believe that architecture should be as emotive as it is functional.
                                </p>
                                <div className="h-[1px] w-12 bg-foreground/20" />
                                <p className="text-xs font-light text-muted uppercase tracking-[0.1em]">Established 2014</p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Philosophy Section (New) */}
            <section className="container mx-auto px-6 mb-48">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
                    <div className="md:col-span-4 border-l border-border pl-8 py-4">
                        <Reveal>
                            <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-muted block mb-8">Philosophy</span>
                            <h3 className="text-xl font-light tracking-tight max-w-[200px]">
                                The rigor of the invisible.
                            </h3>
                        </Reveal>
                    </div>
                    <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12 text-sm font-light leading-relaxed text-muted">
                        <Reveal delay={0.2}>
                            <p>
                                We are driven by a desire to create spaces that are timeless, emotive, and deeply connected to their context. Our approach is collaborative and rigorous, ensuring that every project is a unique reflection of its inhabitants and surroundings.
                            </p>
                        </Reveal>
                        <Reveal delay={0.3}>
                            <p>
                                With a focus on residential, commercial, and hospitality projects, we bring a consistent design philosophy of clarity, craftsmanship, and refined simplicity. Every detail is a considered response to the site and the brief.
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Studio Life — Curated Gallery */}
            <section className="mb-48 bg-soft/30 py-32">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-start mb-24">
                        <Reveal>
                            <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-muted block mb-4">Space & Light</span>
                            <h3 className="text-3xl font-light mb-8 md:mb-0">The Studio Environment</h3>
                        </Reveal>
                        <Reveal delay={0.2} className="max-w-xs">
                            <p className="text-sm font-light text-muted leading-relaxed">
                                Our workspace is an extension of our practice—a place where materials, light, and collaboration intersect.
                            </p>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-12 gap-8 md:gap-12">
                        {/* Featured Large Frame */}
                        <div className="col-span-12 md:col-span-9 mb-12">
                            <MotionImage
                                src={GALLERY[0]}
                                alt="Studio Interior"
                                aspectRatio="aspect-[21/9]"
                                shutterDirection="horizontal"
                                parallaxSpeed={0.03}
                                cursor="ATMOSPHERE"
                                sizes="75vw"
                            />
                        </div>

                        {/* Staggered Vertical Pair */}
                        <div className="col-span-6 md:col-span-4 md:mt-[-10vw]">
                            <MotionImage
                                src={GALLERY[1]}
                                alt="Studio Detail"
                                aspectRatio="aspect-[3/4]"
                                shutterDirection="vertical"
                                delay={0.1}
                                parallaxSpeed={0.08}
                                sizes="33vw"
                            />
                            <Reveal delay={0.2} className="mt-6">
                                <span className="text-[10px] uppercase tracking-widest text-muted">Tactile Surfaces</span>
                            </Reveal>
                        </div>

                        <div className="col-span-6 md:col-span-5 md:mt-24">
                            <MotionImage
                                src={GALLERY[4]}
                                alt="Library"
                                aspectRatio="aspect-[4/5]"
                                shutterDirection="horizontal"
                                delay={0.15}
                                parallaxSpeed={0.1}
                                sizes="42vw"
                            />
                        </div>

                        {/* Wide Base Frame */}
                        <div className="col-span-12 md:col-span-7 md:col-start-4 md:-mt-12">
                            <MotionImage
                                src={GALLERY[3]}
                                alt="Collaborative Space"
                                aspectRatio="aspect-[16/9]"
                                shutterDirection="center"
                                delay={0.1}
                                parallaxSpeed={0.05}
                                sizes="58vw"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section — Editorial Layout */}
            <section className="container mx-auto px-6 mb-48">
                <div className="max-w-4xl mb-32">
                    <Reveal>
                        <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-muted block mb-4">Collaborators</span>
                        <h3 className="text-4xl md:text-5xl font-light leading-tight tracking-tight">The minds shaping our <span className="italic font-serif">architectural</span> landscape.</h3>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-x-12 gap-y-24">
                    {TEAM.map((member, index) => (
                        <div key={index} className={`group ${index % 2 !== 0 ? "md:mt-24" : ""}`}>
                            <div className="overflow-hidden mb-8 aspect-[3/4]">
                                <MotionImage
                                    src={member.image}
                                    alt={member.name}
                                    aspectRatio="aspect-[3/4]"
                                    shutterDirection={index % 2 === 0 ? "vertical" : "horizontal"}
                                    delay={index * 0.1}
                                    parallaxSpeed={0.06}
                                    sizes="(max-width: 768px) 100vw, 25vw"
                                />
                            </div>
                            <Reveal delay={0.2 + index * 0.05}>
                                <div className="space-y-1">
                                    <h4 className="text-sm font-medium tracking-tight">{member.name}</h4>
                                    <p className="text-[10px] uppercase tracking-widest text-muted">{member.role}</p>
                                </div>
                            </Reveal>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
