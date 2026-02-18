"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Reveal } from "@/components/motion/primitives/Reveal";
import { TextReveal } from "@/components/motion/primitives/TextReveal";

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
        <div className="pt-32 pb-20">
            <section className="container mx-auto px-6 mb-32">
                <TextReveal
                    className="text-[12vw] leading-[0.85] font-light tracking-tighter uppercase mb-24 font-serif"
                >
                    Contact
                </TextReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="space-y-12">
                        <Reveal>
                            <div className="space-y-4">
                                <h2 className="text-xs uppercase tracking-[0.2em] font-medium text-muted">Melbourne</h2>
                                <div className="font-serif italic text-2xl">
                                    123 Architecture Lane<br />
                                    Collingwood, VIC 3066
                                </div>
                            </div>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <div className="space-y-4">
                                <h2 className="text-xs uppercase tracking-[0.2em] font-medium text-muted">Inquiries</h2>
                                <div className="font-serif italic text-2xl">
                                    hello@telhaclarke.com.au<br />
                                    +61 3 9000 0000
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    <div className="max-w-xl">
                        {isSubmitSuccessful ? (
                            <Reveal>
                                <div className="p-8 bg-soft border border-border">
                                    <h3 className="text-xl font-serif italic mb-4">Thank you.</h3>
                                    <p className="text-sm text-muted">Your message has been received. We will be in touch shortly.</p>
                                </div>
                            </Reveal>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                                <Reveal delay={0.2}>
                                    <div className="space-y-2">
                                        <label htmlFor="contact-name" className="text-xs uppercase tracking-widest text-muted">Name</label>
                                        <input
                                            id="contact-name"
                                            {...register("name")}
                                            className="w-full bg-transparent border-b border-border py-4 focus:border-black outline-none transition-colors"
                                            placeholder="Your name"
                                            aria-describedby={errors.name ? "name-error" : undefined}
                                        />
                                        {errors.name && <p id="name-error" role="alert" className="text-xs text-red-500">{errors.name.message}</p>}
                                    </div>
                                </Reveal>

                                <Reveal delay={0.3}>
                                    <div className="space-y-2">
                                        <label htmlFor="contact-email" className="text-xs uppercase tracking-widest text-muted">Email</label>
                                        <input
                                            id="contact-email"
                                            {...register("email")}
                                            className="w-full bg-transparent border-b border-border py-4 focus:border-black outline-none transition-colors"
                                            placeholder="Your email"
                                            aria-describedby={errors.email ? "email-error" : undefined}
                                        />
                                        {errors.email && <p id="email-error" role="alert" className="text-xs text-red-500">{errors.email.message}</p>}
                                    </div>
                                </Reveal>

                                <Reveal delay={0.4}>
                                    <div className="space-y-2">
                                        <label htmlFor="contact-message" className="text-xs uppercase tracking-widest text-muted">Message</label>
                                        <textarea
                                            id="contact-message"
                                            {...register("message")}
                                            rows={6}
                                            className="w-full bg-transparent border-b border-border py-4 focus:border-black outline-none transition-colors resize-none"
                                            placeholder="Your message"
                                            aria-describedby={errors.message ? "message-error" : undefined}
                                        />
                                        {errors.message && <p id="message-error" role="alert" className="text-xs text-red-500">{errors.message.message}</p>}
                                    </div>
                                </Reveal>

                                <Reveal delay={0.5}>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="group flex items-center space-x-4 bg-black text-white px-8 py-4 uppercase tracking-widest text-xs hover:bg-muted transition-colors disabled:opacity-50"
                                    >
                                        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                                        <span className="w-8 h-[1px] bg-white group-hover:w-12 transition-all" />
                                    </button>
                                </Reveal>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
