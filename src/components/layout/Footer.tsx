import Link from "next/link";
import { Reveal } from "../motion/primitives/Reveal";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-foreground text-background pt-32 pb-12 overflow-hidden">
            <div className="container mx-auto px-6">

                {/* Mega CTA */}
                <div className="mb-32">
                    <Reveal>
                        <h2 className="text-[12vw] leading-[0.9] font-serif font-light tracking-tighter uppercase whitespace-nowrap">
                            Let&apos;S Talk
                        </h2>
                    </Reveal>
                    <div className="mt-12 flex flex-col md:flex-row justify-between items-start md:items-center">
                        <Reveal delay={0.2}>
                            <Link
                                href="/contact"
                                className="inline-block relative group overflow-hidden"
                                data-cursor="HOVER"
                            >
                                <span className="text-xl md:text-2xl uppercase tracking-[0.1em] border-b border-background/30 pb-1 group-hover:border-background transition-colors duration-500">
                                    Start a Project
                                </span>
                            </Link>
                        </Reveal>

                        <Reveal delay={0.3}>
                            <a href="mailto:hello@telhaclark.com" className="mt-8 md:mt-0 text-lg md:text-xl font-light hover:opacity-70 transition-opacity block">
                                hello@telhaclark.com
                            </a>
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
