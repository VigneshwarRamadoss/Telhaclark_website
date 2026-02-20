"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Reveal } from "@/components/motion/primitives/Reveal";
import TextReveal from "@/components/motion/primitives/TextReveal";

const contactSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email address"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isSubmitSuccessful },
        reset
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (data: ContactFormValues) => {
        // Simulate API call
        console.log(data);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        reset();
    };

    return (
        <div className="pt-32 pb-40">
            {/* Hero Header */}
            <section className="container mx-auto px-6 mb-24 md:mb-40">
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-border/60 pb-12">
                    <div className="overflow-hidden">
                        <TextReveal
                            className="text-[11.5vw] md:text-[9vw] leading-[0.8] font-light tracking-tight uppercase font-serif"
                        >
                            Contact
                        </TextReveal>
                    </div>
                    <Reveal delay={0.3} className="md:max-w-xs mt-10 md:mt-0 md:mb-2">
                        <div className="flex items-center space-x-3 mb-4">
                            <span className="w-2 h-2 rounded-full bg-foreground/20"></span>
                            <span className="text-[10px] uppercase tracking-[0.2em] text-muted font-medium">Directives</span>
                        </div>
                        <p className="text-sm font-light leading-relaxed text-muted-foreground">
                            Creating dialogue through architecture. We welcome new perspectives and collaborative ventures.
                        </p>
                    </Reveal>
                </div>
            </section>

            <section className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">
                    {/* Left: Contact Information */}
                    <div className="md:col-span-5 space-y-24">
                        <div className="grid grid-cols-1 gap-16">
                            <Reveal>
                                <div className="group">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-muted block mb-6">Location</span>
                                    <h2 className="text-3xl font-light leading-tight tracking-tight mb-4">Melbourne Studio</h2>
                                    <address className="not-italic text-sm font-light text-muted leading-relaxed max-w-xs">
                                        123 Architecture Lane<br />
                                        Collingwood, Victoria<br />
                                        Australia 3066
                                    </address>
                                </div>
                            </Reveal>

                            <Reveal delay={0.1}>
                                <div className="group">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-muted block mb-6">Correspondence</span>
                                    <div className="space-y-2">
                                        <a href="mailto:hello@telhaclarke.com.au" className="block text-2xl font-light tracking-tight hover:opacity-50 transition-opacity italic font-serif" data-cursor="EMAIL">
                                            hello@telhaclarke.com.au
                                        </a>
                                        <a href="tel:+61390000000" className="block text-sm font-light text-muted tracking-widest">
                                            +61 3 9000 0000
                                        </a>
                                    </div>
                                </div>
                            </Reveal>

                            <Reveal delay={0.2}>
                                <div className="group pt-12 border-t border-border/50">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-muted block mb-6">Social Registry</span>
                                    <div className="flex space-x-8 text-xs uppercase tracking-[0.2em]">
                                        <a href="#" className="hover:text-muted transition-colors">Instagram</a>
                                        <a href="#" className="hover:text-muted transition-colors">LinkedIn</a>
                                        <a href="#" className="hover:text-muted transition-colors">Vimeo</a>
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    </div>

                    {/* Right: Minimal Form */}
                    <div className="md:col-span-7">
                        {isSubmitSuccessful ? (
                            <Reveal>
                                <div className="h-full flex flex-col justify-center items-center py-24 px-12 bg-soft/30 border border-border/50 text-center space-y-8">
                                    <div className="w-16 h-[1px] bg-foreground/20" />
                                    <h3 className="text-4xl font-light italic font-serif">Message Received.</h3>
                                    <p className="text-sm font-light text-muted max-w-sm leading-relaxed">
                                        Thank you for reaching out. We appreciate your interest and will respond as soon as our schedule permits.
                                    </p>
                                    <button
                                        onClick={() => reset()}
                                        className="text-xs uppercase tracking-[0.2em] border-b border-foreground pb-1 hover:opacity-50 transition-opacity"
                                    >
                                        Send another
                                    </button>
                                </div>
                            </Reveal>
                        ) : (
                            <div className="p-8 md:p-16 bg-soft/20 border border-border/30">
                                <Reveal delay={0.2}>
                                    <h3 className="text-2xl font-light tracking-tight mb-16">Inquiry <span className="text-muted font-serif italic text-lg ml-2">Formal submission</span></h3>
                                </Reveal>

                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
                                    <Reveal delay={0.3} className="w-full">
                                        <div className="group space-y-4">
                                            <label htmlFor="contact-name" className="text-[10px] uppercase tracking-[0.3em] text-muted font-medium">Name</label>
                                            <input
                                                id="contact-name"
                                                suppressHydrationWarning
                                                {...register("name")}
                                                className="w-full bg-transparent border-b border-border py-4 focus:border-foreground outline-none transition-all placeholder:text-muted/30 font-light text-lg"
                                                placeholder="Enter full name"
                                                aria-describedby={errors.name ? "name-error" : undefined}
                                            />
                                            {errors.name && <p id="name-error" role="alert" className="text-[10px] uppercase tracking-widest text-red-500 mt-2">{errors.name.message}</p>}
                                        </div>
                                    </Reveal>

                                    <Reveal delay={0.4} className="w-full">
                                        <div className="group space-y-4">
                                            <label htmlFor="contact-email" className="text-[10px] uppercase tracking-[0.3em] text-muted font-medium">Email</label>
                                            <input
                                                id="contact-email"
                                                suppressHydrationWarning
                                                {...register("email")}
                                                className="w-full bg-transparent border-b border-border py-4 focus:border-foreground outline-none transition-all placeholder:text-muted/30 font-light text-lg"
                                                placeholder="email@example.com"
                                                aria-describedby={errors.email ? "email-error" : undefined}
                                            />
                                            {errors.email && <p id="email-error" role="alert" className="text-[10px] uppercase tracking-widest text-red-500 mt-2">{errors.email.message}</p>}
                                        </div>
                                    </Reveal>

                                    <Reveal delay={0.5} className="w-full">
                                        <div className="group space-y-4">
                                            <label htmlFor="contact-message" className="text-[10px] uppercase tracking-[0.3em] text-muted font-medium">Message</label>
                                            <textarea
                                                id="contact-message"
                                                suppressHydrationWarning
                                                {...register("message")}
                                                rows={4}
                                                className="w-full bg-transparent border-b border-border py-4 focus:border-foreground outline-none transition-all resize-none placeholder:text-muted/30 font-light text-lg"
                                                placeholder="Description of inquiry..."
                                                aria-describedby={errors.message ? "message-error" : undefined}
                                            />
                                            {errors.message && <p id="message-error" role="alert" className="text-[10px] uppercase tracking-widest text-red-500 mt-2">{errors.message.message}</p>}
                                        </div>
                                    </Reveal>

                                    <Reveal delay={0.6}>
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="group relative flex items-center space-x-6 bg-foreground text-background px-12 py-6 uppercase tracking-[0.3em] text-[10px] font-medium overflow-hidden transition-all hover:pr-16 disabled:opacity-50"
                                            data-cursor="SUBMIT"
                                        >
                                            <span className="relative z-10">{isSubmitting ? "Processing..." : "Submit Inquiry"}</span>
                                            <div className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-background/50 group-hover:w-8 transition-all" />
                                        </button>
                                    </Reveal>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
