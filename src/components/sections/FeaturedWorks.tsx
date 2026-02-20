"use client";

import Link from "next/link";
import { Reveal } from "../motion/primitives/Reveal";
import ProjectCard from "./ProjectCard";
import { useScroll } from "framer-motion";
import { Project } from "@/types";
import { MotionTokens } from "../motion/system/MotionTokens";
import Magnetic from "../motion/primitives/Magnetic";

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
    const { scrollYProgress } = useScroll();

    return (
        <section
            className="py-32 md:py-48 overflow-hidden"
            style={{
                background: "var(--background)",
                color: "var(--foreground)",
            }}
        >
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Sticky Sidebar Header */}
                    <div className="md:col-span-3">
                        <div className="sticky top-32">
                            <Reveal>
                                <span
                                    className="block w-12 h-[1px] mb-8"
                                    style={{ background: "var(--border)" }}
                                />
                            </Reveal>
                            <Reveal delay={MotionTokens.delay.stagger}>
                                <h3 className="text-3xl md:text-4xl font-serif font-light leading-tight">
                                    Index{" "}
                                    <span className="italic" style={{ opacity: 0.4 }}>
                                        01—04
                                    </span>
                                </h3>
                            </Reveal>
                            <Reveal delay={MotionTokens.delay.stagger * 3}>
                                <p
                                    className="mt-8 text-sm font-light leading-relaxed max-w-[200px]"
                                    style={{ color: "var(--muted)" }}
                                >
                                    A collection of residential and commercial projects defined by
                                    material honesty and spatial clarity.
                                </p>
                            </Reveal>

                            <Reveal delay={MotionTokens.delay.stagger * 4}>
                                <Magnetic>
                                    <Link
                                        href="/works"
                                        className="inline-block mt-12 text-[10px] uppercase transition-colors border-b"
                                        style={{
                                            letterSpacing: "0.2em",
                                            borderColor: "var(--border)",
                                        }}
                                        data-cursor="OPEN"
                                        onMouseEnter={(e) =>
                                            (e.currentTarget.style.borderColor = "var(--foreground)")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.currentTarget.style.borderColor = "var(--border)")
                                        }
                                    >
                                        View Logic
                                    </Link>
                                </Magnetic>
                            </Reveal>
                        </div>
                    </div>

                    {/* Asymmetric Project Grid */}
                    <div className="md:col-span-9">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-48">
                            {FEATURED.map((project, index) => {
                                // Dynamic Layout Logic
                                const isEven = index % 2 === 0;
                                const isLast = index === FEATURED.length - 1;

                                // Varied margins and padding to create editorial white space
                                const marginTop = index === 1 ? "md:mt-48" : index === 2 ? "md:-mt-24" : "md:mt-0";
                                const paddingX = isEven ? "md:pr-12" : "md:pl-12";

                                // Varied aspect ratios for visual rhythm
                                const heightClass = index === 0
                                    ? "h-[120vw] md:h-[45vw]"
                                    : index === 1
                                        ? "h-[100vw] md:h-[35vw]"
                                        : index === 2
                                            ? "h-[130vw] md:h-[50vw]"
                                            : "h-[110vw] md:h-[40vw]";

                                const widthClass = isLast ? "md:col-span-2" : "md:col-span-1";
                                const maxWidth = isLast ? "md:max-w-[80%] mx-auto" : "w-full";

                                return (
                                    <div
                                        key={project.slug}
                                        className={`${widthClass} ${marginTop} ${paddingX} ${heightClass} ${maxWidth}`}
                                    >
                                        <ProjectCard
                                            project={{
                                                title: project.title,
                                                slug: project.slug,
                                                typology: project.typology as Project["typology"],
                                                year: project.year,
                                                coverPath: project.image,
                                                location: "",
                                                description: "",
                                                heroPath: project.image,
                                                status: "Completed",
                                                gallery: [],
                                            }}
                                            index={index}
                                            scrollYProgress={scrollYProgress}
                                            onClick={() => { }}
                                            priority={index === 0}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
