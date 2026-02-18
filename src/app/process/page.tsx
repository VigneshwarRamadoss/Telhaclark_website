"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import ShutterReveal from "@/components/motion/ShutterReveal";
import ImageParallax from "@/components/motion/ImageParallax";

const steps = [
    {
        title: "Discovery",
        description: "We begin by understanding the unique context of the site and the aspirations of our clients. This phase is about listening, researching, and setting the foundation for a responsive design.",
        number: "01",
        image: "/Images/Whisk_70562dc7a5f0b64ab9f49260189eae30eg.webp",
    },
    {
        title: "Concept",
        description: "Translating ideas into form. We explore spatial arrangements, material palettes, and light to create a cohesive design narrative that balances aesthetics with functionality.",
        number: "02",
        image: "/Images/Whisk_817f9b546370ed29b864e3309595a8daeg.webp",
    },
    {
        title: "Development",
        description: "Refining the details. We rigorously document every aspect of the project, coordinating with consultants to ensure the design integrity is maintained through to construction.",
        number: "03",
        image: "/Images/Whisk_8cc89218964886f88954f4cc5596aba7eg.webp",
    },
    {
        title: "Delivery",
        description: "Realizing the vision. We work closely with builders and craftsmen during construction to ensure the highest quality execution and a seamless delivery of the final space.",
        number: "04",
        image: "/Images/Whisk_8d3027c8995dd0a8ece4e10d687cb06aeg.webp",
    }
];

export default function ProcessPage() {
    return (
        <div className="pt-32 pb-20">
            <section className="container mx-auto px-6 mb-32">
                <TextReveal
                    className="text-[12vw] leading-[0.85] font-light tracking-tighter uppercase mb-24 font-serif"
                >
                    Process
                </TextReveal>

                <div className="space-y-32">
                    {steps.map((step, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <div key={step.number} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
                                <div className={`md:col-span-6 ${isEven ? 'md:col-start-1' : 'md:col-start-7 md:order-2'}`}>
                                    <ShutterReveal direction={isEven ? "horizontal" : "vertical"} delay={0.1}>
                                        <div className="relative aspect-[4/3] overflow-hidden bg-soft" data-cursor="EXPLORE">
                                            <ImageParallax speed={0.08}>
                                                <Image
                                                    src={step.image}
                                                    alt={step.title}
                                                    fill
                                                    className="object-cover grayscale"
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                />
                                            </ImageParallax>
                                        </div>
                                    </ShutterReveal>
                                </div>
                                <div className={`md:col-span-5 ${isEven ? 'md:col-start-8' : 'md:col-start-1 md:order-1'}`}>
                                    <Reveal delay={index * 0.1}>
                                        <span className="text-[10rem] font-serif italic leading-none text-transparent [-webkit-text-stroke:1px_rgba(0,0,0,0.06)] block -mb-12">
                                            {step.number}
                                        </span>
                                        <h2 className="text-3xl font-serif italic tracking-tight mb-6">{step.title}</h2>
                                        <p className="text-sm font-light text-muted leading-relaxed max-w-sm">
                                            {step.description}
                                        </p>
                                    </Reveal>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
