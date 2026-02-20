import Link from "next/link";
import { Reveal } from "../motion/primitives/Reveal";
import Magnetic from "../motion/primitives/Magnetic";
import { MotionTokens } from "../motion/system/MotionTokens";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-foreground text-background pt-32 pb-12 overflow-hidden">
            {/* Visual Depth Overlay */}
            <div
                className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
                style={{ background: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
            />

            <div className="container mx-auto px-6 relative z-10">

                {/* Mega CTA */}
                <div className="mb-32">
                    <Reveal>
                        <h2 className="type-fluid-hero font-serif font-light tracking-tighter uppercase whitespace-nowrap opacity-90 mix-blend-difference">
                            Let&apos;S Talk
                        </h2>
                    </Reveal>
                    <div className="mt-12 flex flex-col md:flex-row justify-between items-start md:items-center">
                        <Reveal delay={MotionTokens.delay.ui}>
                            <Magnetic>
                                <Link
                                    href="/contact"
                                    className="inline-block relative group overflow-hidden"
                                    data-cursor="HOVER"
                                >
                                    <span className="text-xl md:text-3xl uppercase tracking-[0.15em] border-b border-background/20 pb-2 group-hover:border-background transition-colors duration-500">
                                        Start a Project
                                    </span>
                                </Link>
                            </Magnetic>
                        </Reveal>

                        <Reveal delay={MotionTokens.delay.ui + 0.1}>
                            <Magnetic>
                                <a href="mailto:hello@telhaclark.com" className="mt-8 md:mt-0 text-lg md:text-2xl font-light hover:opacity-70 transition-opacity block font-serif italic">
                                    hello@telhaclark.com
                                </a>
                            </Magnetic>
                        </Reveal>
                    </div>
                </div>

                {/* Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-background/20 pt-16 mb-20">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-xs uppercase tracking-[0.2em] font-medium mb-6 opacity-60">Socials</h3>
                        <div className="flex flex-col space-y-2 text-sm font-light">
                            <a href="#" className="footer-link w-fit">Instagram</a>
                            <a href="#" className="footer-link w-fit">LinkedIn</a>
                            <a href="#" className="footer-link w-fit">Pinterest</a>
                        </div>
                    </div>

                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-xs uppercase tracking-[0.2em] font-medium mb-6 opacity-60">Studio</h3>
                        <div className="flex flex-col space-y-2 text-sm font-light">
                            <Link href="/works" className="footer-link w-fit">Works</Link>
                            <Link href="/studio" className="footer-link w-fit">About</Link>
                            <Link href="/process" className="footer-link w-fit">Process</Link>
                            <Link href="/contact" className="footer-link w-fit">Contact</Link>
                        </div>
                    </div>

                    <div className="col-span-1 md:col-span-2 md:text-right">
                        <h3 className="text-xs uppercase tracking-[0.2em] font-medium mb-6 opacity-60">Location</h3>
                        <p className="text-sm font-light leading-relaxed opacity-60">
                            123 Architecture Lane<br />
                            Melbourne, VIC 3000<br />
                            Australia
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.25em] font-mono opacity-50">
                    <p>© {currentYear} Telha Clarke</p>
                    <div className="flex space-x-8 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:opacity-100 transition-opacity">Privacy</Link>
                        <Link href="/imprint" className="hover:opacity-100 transition-opacity">Imprint</Link>
                        <span>V.01 [A]</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
