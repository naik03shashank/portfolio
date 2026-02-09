"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Contact() {
    return (
        <section id="contact" className="py-20 md:py-32 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Let&apos;s <span className="text-primary">Connect</span></h2>
                        <p className="text-muted-foreground text-lg mb-8 max-w-md leading-relaxed">
                            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                        </p>

                        <div className="space-y-6">
                            <a href="mailto:naikshashank211@gmail.com" className="flex items-center gap-4 group cursor-pointer w-fit">
                                <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-primary group-hover:bg-primary/5 transition-all">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Email Me</p>
                                    <p className="text-lg font-medium group-hover:text-primary transition-colors">naikshashank211@gmail.com</p>
                                </div>
                            </a>

                            <div className="flex items-center gap-4 group w-fit">
                                <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-primary group-hover:bg-primary/5 transition-all">
                                    <MessageSquare className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Social Presence</p>
                                    <div className="flex items-center gap-4 mt-1">
                                        <a href="https://github.com/naik03shashank" target="_blank" className="hover:text-primary transition-colors"><Github className="h-5 w-5" /></a>
                                        <a href="#" className="hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></a>
                                        <a href="#" className="hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-8 md:p-10 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -mr-32 -mt-32 transition-colors group-hover:bg-primary/20" />

                        <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground ml-1">Name</label>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        suppressHydrationWarning
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary/50 transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground ml-1">Email</label>
                                    <input
                                        type="email"
                                        placeholder="Your Email"
                                        suppressHydrationWarning
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary/50 transition-colors"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground ml-1">Message</label>
                                <textarea
                                    rows={4}
                                    placeholder="Tell me about your project..."
                                    suppressHydrationWarning
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary/50 transition-colors resize-none"
                                />
                            </div>
                            <Button size="lg" suppressHydrationWarning className="w-full rounded-xl gap-2 font-bold text-base h-14 relative overflow-hidden group">
                                <span className="relative z-10 flex items-center gap-2">
                                    Send Message
                                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                </span>
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-primary via-purple-400 to-primary bg-size-200"
                                    initial={{ backgroundPosition: "0% 0%" }}
                                    animate={{ backgroundPosition: "200% 0%" }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                />
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
