"use client";

import Link from "next/link";
import { Reveal } from "../motion/primitives/Reveal";
import FluidType from "../motion/primitives/FluidType";
import ProjectCard from "./ProjectCard";
import { useScroll } from "framer-motion";
import { Project } from "@/types";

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
                    <div className="col-span-12 md:col-span-7 h-[160vw] md:h-[50vw]">
                        <ProjectCard
                            project={{
                                title: FEATURED[0].title,
                                slug: FEATURED[0].slug,
                                typology: FEATURED[0].typology as Project['typology'],
                                year: FEATURED[0].year,
                                coverPath: FEATURED[0].image,
                                location: "",
                                description: "",
                                heroPath: FEATURED[0].image,
                                status: "Completed",
                                gallery: []
                            }}
                            index={0}
                            scrollYProgress={scrollYProgress}
                            onClick={(e) => { }}
                            priority={true}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-4 md:col-start-9 md:mt-32 h-[120vw] md:h-[40vw]">
                        <ProjectCard
                            project={{
                                title: FEATURED[1].title,
                                slug: FEATURED[1].slug,
                                typology: FEATURED[1].typology as Project['typology'],
                                year: FEATURED[1].year,
                                coverPath: FEATURED[1].image,
                                location: "",
                                description: "",
                                heroPath: FEATURED[1].image,
                                status: "Completed",
                                gallery: []
                            }}
                            index={1}
                            scrollYProgress={scrollYProgress}
                            onClick={(e) => { }}
                            priority={true}
                        />
                    </div>

                    {/* Row 2 — Two equal with offset */}
                    <div className="col-span-12 md:col-span-5 md:col-start-2 h-[120vw] md:h-[40vw]">
                        <ProjectCard
                            project={{
                                title: FEATURED[2].title,
                                slug: FEATURED[2].slug,
                                typology: FEATURED[2].typology as Project['typology'],
                                year: FEATURED[2].year,
                                coverPath: FEATURED[2].image,
                                location: "",
                                description: "",
                                heroPath: FEATURED[2].image,
                                status: "Completed",
                                gallery: []
                            }}
                            index={2}
                            scrollYProgress={scrollYProgress}
                            onClick={(e) => { }}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-5 md:col-start-8 md:-mt-16 h-[60vw] md:h-[30vw]">
                        <ProjectCard
                            project={{
                                title: FEATURED[3].title,
                                slug: FEATURED[3].slug,
                                typology: FEATURED[3].typology as Project['typology'],
                                year: FEATURED[3].year,
                                coverPath: FEATURED[3].image,
                                location: "",
                                description: "",
                                heroPath: FEATURED[3].image,
                                status: "Completed",
                                gallery: []
                            }}
                            index={3}
                            scrollYProgress={scrollYProgress}
                            onClick={(e) => { }}
                            isWide={true}
                        />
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
